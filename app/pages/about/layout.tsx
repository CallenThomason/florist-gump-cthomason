interface AboutLayoutProps{
    children: React.ReactNode; 
}

const Aboutlayout = ({children}: AboutLayoutProps) => {
  return (
   <main>
    <h1 className="text-5xl font-extrabold text-center">About</h1>
    <p className="text-2xl font-semibold text-center pb-3">Life is like a Bouque of Flowers, you never know what your gonna get</p>
    {children}
   </main>
  )
}

export default Aboutlayout