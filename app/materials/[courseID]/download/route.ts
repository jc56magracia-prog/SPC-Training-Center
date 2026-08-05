import { NextResponse, type NextRequest } from "next/server"

import { getMaterialAccess } from "@/lib/materials"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseID: string }> }
) {
  const { courseID } = await params
  const access = await getMaterialAccess(Number(courseID))

  if (!access.ok) {
    if (access.status === 401) {
      const loginUrl = new URL("/login", request.url)
      loginUrl.searchParams.set("redirect", `/materials/${courseID}/download`)
      return NextResponse.redirect(loginUrl)
    }

    return NextResponse.json({ error: access.message }, { status: access.status })
  }

  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase.storage
    .from("course-files")
    .createSignedUrl(access.material.filePath, 60, {
      download: access.material.fileName,
    })

  if (error || !data?.signedUrl) {
    console.error("Failed to create material download URL:", error?.message)
    return NextResponse.json(
      { error: "The material could not be downloaded." },
      { status: 500 }
    )
  }

  return NextResponse.redirect(data.signedUrl)
}
