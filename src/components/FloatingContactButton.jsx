import { FaWhatsapp } from "react-icons/fa";
import "./FloatingContactButton.css";

export default function FloatingWhatsApp() {

  const whatsappNumber = "8275116547";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
    >
      <FaWhatsapp />
    </a>
  );
}
