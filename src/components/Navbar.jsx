export default function Navbar() {
  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold">HerbSerenity</h1>
      <ul className="flex gap-6 text-sm">
        <li><a href="#home" className="hover:text-green-200">Home</a></li>
        <li><a href="#about" className="hover:text-green-200">About</a></li>
        <li><a href="#products" className="hover:text-green-200">Products</a></li>
        <li><a href="#contact" className="hover:text-green-200">Contact</a></li>
      </ul>
    </nav>
  )
}