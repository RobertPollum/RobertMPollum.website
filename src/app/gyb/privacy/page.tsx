import Link from 'next/link'
import styles from '../../about/about.module.css'

export const metadata = {
  title: 'Got Your Back Pollum — Privacy Policy',
}

export default function GybPrivacyPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Got Your Back Pollum Privacy Policy</h1>

      <section className={styles.section}>
        <p>Last updated: December 21, 2026</p>
        <p>
          This policy covers <Link href="/gyb/">Got Your Back Pollum</Link>, a private
          Gmail backup setup used only by members of the Pollum household.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Data accessed</h2>
        <p>
          With the account owner&apos;s explicit consent through Google&apos;s
          sign-in screen, Got Your Back Pollum reads the email messages and labels in
          that person&apos;s Gmail account so they can be copied into a backup.
          When the owner asks for a restore, it can also write messages back
          into their own account.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How data is used and stored</h2>
        <ul className={styles.list}>
          <li>
            Messages are saved only to storage that is privately owned and kept
            in our home. They are never uploaded to any third-party service.
          </li>
          <li>
            Data is used only to keep a backup of, and restore, the
            owner&apos;s own mail.
          </li>
          <li>
            Data is never sold, shared, used for advertising, or used to train
            AI or machine-learning models.
          </li>
          <li>
            Sign-in tokens are kept on that same private storage and are used
            only by the backup job.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Google API Services User Data Policy</h2>
        <p>
          Got Your Back Pollum&apos;s use of information received from Google APIs
          adheres to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Revoking access and deleting data</h2>
        <p>
          You can revoke Got Your Back Pollum&apos;s access at any time from your{' '}
          <a
            href="https://myaccount.google.com/connections"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Account connections
          </a>{' '}
          page. Backed-up copies are deleted on request.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Contact</h2>
        <p>
          Questions about this policy go to the support email shown on the
          Google sign-in screen for Got Your Back Pollum.
        </p>
      </section>
    </main>
  )
}
