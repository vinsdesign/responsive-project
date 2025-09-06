function NavLink({ to, text }) {
  return (
    <li className="text-white ">
      <a href={to}>{text}</a>
    </li>
  )
}

export default NavLink
