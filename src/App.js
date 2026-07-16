import Navbar from './components/navbar/navbar';
import MainLayout from './layout/MainLayout';
import { FloatingWhatsApp } from "react-floating-whatsapp";
import logo from "./assets/images/favicon.png"

function App() {
  return (
    <div>
      <Navbar />
      <MainLayout />
      <FloatingWhatsApp
        phoneNumber="919294885826"
        accountName="Vishal Choudhary"
        avatar={logo}
        chatMessage="Hi! Thanks for visiting my portfolio"
        statusMessage="Typically replies within a few minutes"
        placeholder="Type your message..."
        allowEsc
        allowClickAway
        notification
        notificationDelay={3000}
      />
    </div>
  );
}

export default App;
