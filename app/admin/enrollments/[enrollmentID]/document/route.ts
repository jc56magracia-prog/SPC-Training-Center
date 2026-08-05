import { NextResponse, type NextRequest } from "next/server"

import { getViewer } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ enrollmentID: string }> }
) {
  const { enrollmentID } = await params
  const viewer = await getViewer()

  if (!viewer) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set(
      "redirect",
      `/admin/enrollments/${enrollmentID}/document`
    )
    return NextResponse.redirect(loginUrl)
  }

  if (viewer.role !== "admin") {
    return NextResponse.json(
      { error: "Administrator access is required." },
      { status: 403 }
    )
  }

  const enrollmentId = Number(enrollmentID)

  if (!Number.isInteger(enrollmentId) || enrollmentId <= 0) {
    return NextResponse.json(
      { error: "Invalid enrollment." },
      { status: 400 }
    )
  }

  const supabase = await createServerSupabaseClient()
  const { data: enrollment, error } = await supabase
    .from("enrollments")
    .select("document_name, document_path")
    .eq("id", enrollmentId)
    .maybeSingle()

  if (error) {
    console.error(
      "Failed to retrieve enrollment document:",
      error.message
    )
    return NextResponse.json(
      { error: "The enrollment document could not be loaded." },
      { status: 500 }
    )
  }

  if (!enrollment?.document_name || !enrollment.document_path) {
    return NextResponse.json(
      { error: "No document is attached to this enrollment." },
      { status: 404 }
    )
  }

  const { data, error: signedUrlError } = await supabase.storage
    .from("enrollment-files")
    .createSignedUrl(enrollment.document_path, 60, {
      download: enrollment.document_name,
    })

  if (signedUrlError || !data?.signedUrl) {
    console.error(
      "Failed to create enrollment document URL:",
      signedUrlError?.message
    )
    return NextResponse.json(
      { error: "The enrollment document could not be downloaded." },
      { status: 500 }
    )
  }

  const response = NextResponse.redirect(data.signedUrl)
  response.headers.set("Cache-Control", "private, no-store")
  return response
}
