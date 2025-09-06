import NavLink from './NavLink'
import { FaGithub } from 'react-icons/fa'
import { FaLinkedin } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa'

const Navbar = () => {
  return (
    <>
      <div className="flex justify-between items-center mt-5">
        <h1 className="text-3xl text-white font-jakartaSans-bold capitalize">
          portfolio<span className="text-primary">.</span>
        </h1>
        <ul className="flex gap-5 text-white text-lg font-jakartaSans-medium">
          <NavLink to="#home" text="Home" />
          <NavLink to="#about" text="About Me" />
          <NavLink to="#portfolio" text="Portfolio" />
          <NavLink to="#skill" text="Skill" />
          <NavLink to="#Contact" text="Contact" />
        </ul>
        <div className="flex gap-5 text-white text-2xl">
          <FaInstagram />
          <FaGithub />
          <FaLinkedin />
        </div>
      </div>
    </>
  )
}

export default Navbar
