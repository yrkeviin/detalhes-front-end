import Link from "next/link";
import styles from  "./page.module.css"

export default function Home() {
  return (
    <div>
      <h1>Página Inicial</h1>

      <Link href="/lista">Ir para a Lista</Link>
    </div>
  )
}