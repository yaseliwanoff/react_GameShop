import Topbar from "./Topbar";
import Navbar from './Navbar';

const Header = () => {
  return (
    <header>
      <Topbar />
      <div className="border-b border-[#ededed]">
        <Navbar />
      </div>
    </header>
  )
}

export default Header;
