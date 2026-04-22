import React from 'react'
import styles from '@/styles/header.module.css'
import Link from 'next/link'


const Header = () => {
  return (
    <div className={styles.header}>
      <div>
        <Link href={'/'} className={styles.logo}>Launchio</Link>
      </div>
      <div className={styles.navLinks}>
        <Link href={'/features'}>Features</Link>
        <Link href={'/pricing'}>Pricing</Link>
      </div>
      <div className={styles.authLinks}>
        <Link href={'/register'} className={styles.signupBtn}>Signup</Link>
        <Link href={'/login'} className={styles.loginBtn}>Login</Link>
      </div>
    </div>
  )
}

export default Header