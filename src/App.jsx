import { useState } from 'react'
import DataImage from './data'
/*import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'*/

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* Hero Section */}
    <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
      <div>
        <div className="flex items-center gap-3 mb-6 bg-zinc-700 w-fit p-4 rounded-2xl ">
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" />
          <q>Lorem ipsum dolor sit amet consectetur adipisicing elit.</q>
        </div>
        <h1 className="text-xl/relaxed font-bold mb-6">Munzir Tamam | System Architect & Infrastructure Engineer</h1>
        <p className="text-base/loose mb-6 opacity-60">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate quo voluptatibus nesciunt cupiditate voluptatum maiores illum ab maxime amet non labore, ea voluptatem aperiam sapiente? Sed, quaerat animi. Adipisci perferendis pariatur tempore impedit aliquam ratione a, maxime commodi consequuntur, ex necessitatibus et mollitia fugiat recusandae! Repudiandae sapiente est tempora accusamus.</p>
        <div className="flex items-center sm:gap-4 gap-2">
          <a href="#" className="bg-blue-500 p-3 rounded-2xl hover:bg-blue-400">
          Download CV <i className="ri-download-2-line"></i> {/* Perhatikan className dan nama icon */}
          </a>
          <a href="#" className="bg-zinc-500 p-3 rounded-2xl hover:bg-zinc-400">
          Portofolio <i className="ri-folder-user-line"></i> {/* Perhatikan className */}
          </a>
        </div>
      </div>
      <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] rounded-3xl object-cover md:ml-auto" />
    </div>

    {/* About Section */}
    {/* Description */}
    <div className="About mt-20 py-8">
      <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-700 rounded-lg">
        <img src={DataImage.HeroImage} alt="Image" className="w-25 rounded-md mb-10 sm:hidden" />
        <p className="text-base/loose mb-10">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Hic reiciendis sed rem ea. Quo magni earum totam quis repellat. Sit odio excepturi consequuntur laboriosam ipsam error debitis earum minus, distinctio omnis odit, consectetur deleniti vero. Ad, optio! Unde dolorum eligendi quam sunt, facere beatae nemo? Ipsa adipisci laborum, exercitationem repellendus impedit soluta dolorem asperiores molestias. Nobis corrupti culpa recusandae iure hic, voluptates porro sapiente accusamus assumenda magnam, aperiam quibusdam quisquam? Earum ipsam est consectetur ea ad quae. Ut perspiciatis facere aspernatur recusandae sed! Aperiam voluptatum optio assumenda velit facilis consectetur accusantium nemo, amet quaerat! Voluptates aliquid asperiores non consectetur tempore.</p>
        <div className="flex items-center justify-between">
        <img src={DataImage.HeroImage} alt="Image" className="w-30 rounded-mg sm:block hidden" />
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-4xl mb-1">
              8<span className="text-blue-400">+</span>
            </h1>
            <p>Proyek Selesai</p>
          </div>
          <div>
            <h1 className="text-4xl mb-1">
              2<span className="text-blue-400">+</span>
            </h1>
            <p>Tahun Pengalaman</p>
          </div>
        </div>
        </div>
      </div>
    </div>

    {/* Tools yang digunakan */}
<div className="tools mt-32">
  <h1 className="text-3xl/snug font-bold mb-4">Tools yang dipakai</h1>
  <p className="w-3/5 text-base/loose opacity-70">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum consequatur voluptatibus vero?.</p>
  <div className="tools-box mt-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
    <div className="flex items-center gap-4 p-3 border border-zinc-600 rounded-md hover:bg-zinc-700 group transition-all">
      <img src={DataImage.HeroImage} alt="Tools Image" className="w-14 bg-zinc-700 p-2 rounded group-hover:bg-zinc-900 transition-all"/>
      <div>
        <h4 className="font-semibold text-lg">Nama Tools</h4>
        <p className="text-sm opacity-60">Desain App</p>
      </div>
    </div>
  </div>
</div>
</>  )
}

export default App
