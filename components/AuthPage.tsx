"use client"

import { type FormEvent, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { supabase } from "@/lib/supabase"
import styles from "@/components/AuthPage.module.css"

type AuthMode = "login" | "signup"

export default function AuthPage({
  mode,
  redirectPath,
}: {
  mode: AuthMode
  redirectPath: string
}) {
  const router = useRouter()
  const isLogin = mode === "login"
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false)

  const otherAuthHref = `${isLogin ? "/signup" : "/login"}?redirect=${encodeURIComponent(
    redirectPath
  )}`

  useEffect(() => {
    let mounted = true

    async function checkCurrentSession() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!mounted) return

      if (user) {
        router.replace(redirectPath)
        return
      }

      setCheckingSession(false)
    }

    void checkCurrentSession()

    return () => {
      mounted = false
    }
  }, [redirectPath, router])

  async function handleGoogleSignIn() {
    setLoading(true)
    setErrorMessage("")
    setSuccessMessage("")

    try {
      const returnUrl = `${window.location.origin}/login?redirect=${encodeURIComponent(
        redirectPath
      )}`
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: returnUrl },
      })

      if (error) setErrorMessage(error.message)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to continue with Google."
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage("")
    setSuccessMessage("")

    if (!isLogin && !fullName.trim()) {
      setErrorMessage("Please enter your full name.")
      return
    }

    if (password.length < 6) {
      setErrorMessage("Password must contain at least 6 characters.")
      return
    }

    if (!isLogin && password !== confirmPassword) {
      setErrorMessage("Passwords do not match.")
      return
    }

    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        })

        if (error) {
          setErrorMessage(error.message)
          return
        }

        setSuccessMessage("Welcome back. Redirecting to your account...")
        router.replace(redirectPath)
        router.refresh()
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { full_name: fullName.trim() },
          emailRedirectTo:
            `${window.location.origin}/login?redirect=${encodeURIComponent(
              redirectPath
            )}`,
        },
      })

      if (error) {
        setErrorMessage(error.message)
        return
      }

      if (data.session) {
        setSuccessMessage("Your account is ready. Redirecting...")
        router.replace(redirectPath)
        router.refresh()
        return
      }

      setAwaitingConfirmation(true)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : isLogin
            ? "Unable to log in."
            : "Unable to create your account."
      )
    } finally {
      setLoading(false)
    }
  }

  if (checkingSession) {
    return (
      <div className={styles.checking}>
        <div role="status">
          <LoaderCircle className={styles.spinner} aria-hidden="true" />
          Checking your account...
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.dots} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <AuthNavigation activeMode={mode} redirectPath={redirectPath} />

      <div className={styles.content}>
        <AnimatePresence mode="wait">
          {awaitingConfirmation ? (
            <motion.section
              key="confirmation"
              className={styles.panel}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.kicker}>One last step</span>
              <div className={styles.successIcon}>
                <Check aria-hidden="true" />
              </div>
              <h1 className={styles.heading}>Check your inbox</h1>
              <p className={styles.subheading}>
                We sent a confirmation link to <strong>{email}</strong>. Confirm
                your email, then return to sign in.
              </p>
              <Link href={otherAuthHref} className={styles.submit}>
                Continue to login <ArrowRight aria-hidden="true" />
              </Link>
            </motion.section>
          ) : (
            <motion.section
              key={mode}
              className={styles.panel}
              initial={{ opacity: 0, x: isLogin ? -36 : 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 36 : -36 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.kicker}>
                {isLogin ? "Account access" : "Student registration"}
              </span>
              <h1 className={styles.heading}>
                {isLogin ? "Welcome back" : "Start learning"}
              </h1>
              <p className={styles.subheading}>
                {isLogin
                  ? "Sign in to continue your programs, enrollments, and course materials."
                  : "Create your SPC Training Center account and take the next step in your technology career."}
              </p>

              {errorMessage && (
                <div role="alert" className={styles.message}>
                  {errorMessage}
                </div>
              )}
              {successMessage && (
                <div
                  role="status"
                  className={`${styles.message} ${styles.messageSuccess}`}
                >
                  {successMessage}
                </div>
              )}

              <div className={styles.form}>
                <button
                  type="button"
                  className={styles.google}
                  onClick={() => void handleGoogleSignIn()}
                  disabled={loading}
                >
                  <span className={styles.googleMark} aria-hidden="true">
                    G
                  </span>
                  Continue with Google
                </button>

                <div className={styles.divider}>or continue with email</div>

                <form className={styles.form} onSubmit={handleSubmit}>
                  {!isLogin && (
                    <div className={styles.fieldWrap}>
                      <UserRound className={styles.fieldIcon} aria-hidden="true" />
                      <input
                        className={styles.field}
                        type="text"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        placeholder="Full name"
                        aria-label="Full name"
                        autoComplete="name"
                        required
                        disabled={loading}
                      />
                    </div>
                  )}

                  <div className={styles.fieldWrap}>
                    <Mail className={styles.fieldIcon} aria-hidden="true" />
                    <input
                      className={styles.field}
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      autoComplete="email"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className={styles.fieldWrap}>
                    <LockKeyhole className={styles.fieldIcon} aria-hidden="true" />
                    <input
                      className={styles.field}
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Password"
                      aria-label="Password"
                      autoComplete={isLogin ? "current-password" : "new-password"}
                      minLength={6}
                      required
                      disabled={loading}
                    />
                    <PasswordVisibilityButton
                      visible={showPassword}
                      onClick={() => setShowPassword((value) => !value)}
                    />
                  </div>

                  {!isLogin && (
                    <div className={styles.fieldWrap}>
                      <LockKeyhole className={styles.fieldIcon} aria-hidden="true" />
                      <input
                        className={styles.field}
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        placeholder="Confirm password"
                        aria-label="Confirm password"
                        autoComplete="new-password"
                        minLength={6}
                        required
                        disabled={loading}
                      />
                    </div>
                  )}

                  <button type="submit" className={styles.submit} disabled={loading}>
                    {loading ? (
                      <>
                        <LoaderCircle className={styles.spinner} aria-hidden="true" />
                        {isLogin ? "Signing in..." : "Creating account..."}
                      </>
                    ) : (
                      <>
                        {isLogin ? "Sign in" : "Create account"}
                        <ArrowRight aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              <p className={styles.switch}>
                {isLogin ? "New to SPC Training Center?" : "Already have an account?"}
                <Link href={otherAuthHref}>
                  {isLogin ? "Create an account" : "Sign in"}
                </Link>
              </p>

              <p className={styles.legal}>
                By continuing, you agree to the{" "}
                <Link href="/contact">student policies</Link> and{" "}
                <Link href="/contact">privacy notice</Link> of SPC Training Center.
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function PasswordVisibilityButton({
  visible,
  onClick,
}: {
  visible: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={styles.revealButton}
      onClick={onClick}
      aria-label={visible ? "Hide password" : "Show password"}
    >
      {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
    </button>
  )
}

function AuthNavigation({
  activeMode,
  redirectPath,
}: {
  activeMode: AuthMode
  redirectPath: string
}) {
  return (
    <nav className={styles.nav} aria-label="Authentication navigation">
      <Link href="/" className={styles.brand}>
        <span className={styles.brandMark}>
          <Image
            src="/logo.webp"
            alt=""
            width={44}
            height={44}
            priority
          />
        </span>
        <span className={styles.brandCopy}>
          <strong>SPC Training Center</strong>
          <small>Technology & professional learning</small>
        </span>
      </Link>

      <div className={styles.navLinks}>
        <Link href="/about">About</Link>
        <Link href="/courses">Programs</Link>
        <Link href="/instructors">Mentors</Link>
      </div>

      <div className={styles.navActions}>
        <Link
          href={`/login?redirect=${encodeURIComponent(redirectPath)}`}
          className={activeMode === "login" ? styles.navButtonPrimary : styles.navButton}
          aria-current={activeMode === "login" ? "page" : undefined}
        >
          Log in
        </Link>
        <Link
          href={`/signup?redirect=${encodeURIComponent(redirectPath)}`}
          className={activeMode === "signup" ? styles.navButtonPrimary : styles.navButton}
          aria-current={activeMode === "signup" ? "page" : undefined}
        >
          Sign up
        </Link>
      </div>
    </nav>
  )
}
