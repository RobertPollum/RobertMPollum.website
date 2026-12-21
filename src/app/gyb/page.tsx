import Link from 'next/link'
import styles from '../about/about.module.css'

export const metadata = {
  title: 'Got Your Back Pollum — Personal Gmail Backup',
}

export default function GybPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Got Your Back Pollum</h1>

      <section className={styles.section}>
        <h2>What it is</h2>
        <p>
          Got Your Back Pollum is a private, non-commercial setup of the open-source{' '}
          <a
            href="https://github.com/GAM-team/got-your-back"
            target="_blank"
            rel="noopener noreferrer"
          >
            Got Your Back (GYB)
          </a>{' '}
          tool. It backs up the Gmail accounts of members of the Pollum
          household to storage that we own at home.
        </p>
        <p>
          It is not offered to the public. Only household members who sign in
          with their own Google account and approve access are backed up.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Privacy</h2>
        <p>
          See the <Link href="/gyb/privacy/">privacy policy</Link> for what data
          is accessed and how it is stored.
        </p>
      </section>
    </main>
  )
}
