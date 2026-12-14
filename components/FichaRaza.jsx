async function FichaRaza({ params }) {
  // En Next.js 16 params es una promesa
  const { slug } = await params
  return <h1 className="text-3xl font-bold">{slug}</h1>
}

export default FichaRaza
