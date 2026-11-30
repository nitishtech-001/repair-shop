import Link from "next/link"

export default function Home() {
  return (
    <div>
      <div className="bg-image flex justify-center items-center">
        <div className="bg-gray-500/90 p-12 rounded-lg w-xl text-center">
          <h2 className="font-bold text-white/90 text-2xl">Nitish&apos;s Computer <br />Repair Shop</h2>
          <address className="text-blue-300/90 font-semibold text-md">4u Imaginary house in New Town</address>
          <p className="text-blue-400 font-semibold">Open Daily: <span className="text-green-500 font-bold text-xl">9 Am to 5 Pm </span></p>
          <Link href="tel:8789256958" className="hover:underline text-red-200 text-lg hover:cursor-pointer">+91 8789352568</Link>

        </div>
        
      </div>
    </div>
  );
}
