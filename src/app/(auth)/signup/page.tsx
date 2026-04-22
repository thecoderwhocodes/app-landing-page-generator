"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

import styles from '@/styles/auth.module.css'
import React from 'react'

export default function LoginPage() {
    const router = useRouter()
    
    const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    // 🔐 simple validation
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })

    if (error) {
      setErrorMsg(error.message)
      setLoading(false)
      return
    }

    router.push("/login")
  }


  return (
    <div className={styles.authContainer}>
        <h1>Sign up to <span>Launchio</span></h1>

        <form onSubmit={handleSignup} className={styles.authForm}>
            <div className={styles.authFormInputs}>
              <input type="email" className={styles.authFormInput} required id="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="password" className={styles.authFormInput} required id="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <input type="password" className={styles.authFormInput} required id="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>

            {errorMsg && (
                <p className="text-sm text-red-400">{errorMsg}</p>
            )}

            <button
                type="submit"
                disabled={loading}
                className={styles.authFormBtn}
            >
                {loading ? "Signing up..." : "Sign up"}
            </button>
        </form>
          
          <a href="/login" className={styles.authFormLink}>
            Already have an account?
          </a>
    </div>
  )
}
