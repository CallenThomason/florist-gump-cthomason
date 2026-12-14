interface BouquetLayoutProps{
    children: React.ReactNode; 
}

const Bouquetlayout = ({children}: BouquetLayoutProps) => {
  return (
   <main>
    <h1 className="text-5xl font-extrabold text-center">Bouquets</h1>
    <p className="text-2xl font-semibold text-center pb-3">Purchase a Bouquet for Any Occasion</p>
    {children}
   </main>
  )
}

export default Bouquetlayout
