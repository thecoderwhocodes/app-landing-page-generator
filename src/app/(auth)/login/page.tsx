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
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setErrorMsg(error.message)
      setLoading(false)
      return
    }

    // Erfolgreich → weiterleiten
    router.push("/test")
  }


  return (
    <div className={styles.authContainer}>
        <h1>Log in to <span>Launchio</span></h1>

        <form onSubmit={handleLogin} className={styles.authForm}>
            <div className={styles.authFormInputs}>
              <input type="email" className={styles.authFormInput} required id="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="password" className={styles.authFormInput} required id="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            {errorMsg && (
                <p className="text-sm text-red-400">{errorMsg}</p>
            )}

            <button
                type="submit"
                disabled={loading}
                className={styles.authFormBtn}
            >
                {loading ? "Signing in..." : "Sign in"}
            </button>
        </form>
          
          <a href="/signup" className={styles.authFormLink}>
            Don’t have an account?
          </a>
    </div>
  )
}
