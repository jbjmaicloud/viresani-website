import "./Services.css";
import {
  FaLaptop,
  FaNetworkWired,
  FaTools,
  FaBuilding,
  FaHdd,
  FaShoppingCart
} from "react-icons/fa";

export default function Services() {
  const data = [
    { 
      icon: <FaLaptop />, 
      title: "Laptop & Desktop Repair", 
      text: "We provide complete laptop and desktop repair services including hardware replacement, motherboard repair, OS installation and performance optimization. Our certified technicians ensure quality service with proper testing before delivery. All repairs are done using genuine spare parts. Customer satisfaction and device safety are our top priorities." 
    },

    { 
      icon: <FaNetworkWired />, 
      title: "Networking Solutions", 
      text: "Our networking services include LAN setup, WiFi configuration, firewall security, server installation and structured cabling. We design secure and scalable networks for offices and enterprises. Our solutions improve connectivity, speed and data protection. End-to-end support is provided for smooth operations." 
    },

    { 
      icon: <FaTools />, 
      title: "AMC & Maintenance", 
      text: "We offer Annual Maintenance Contracts (AMC) for businesses to ensure uninterrupted IT operations. Our proactive maintenance prevents system failures and reduces downtime. Services include regular health checks, updates and troubleshooting. Dedicated support ensures long-term system performance." 
    },

    { 
      icon: <FaBuilding />, 
      title: "Office IT Setup", 
      text: "We handle complete IT infrastructure setup for new offices including systems, networking, servers and security. Our team ensures smooth installation and configuration of all devices. We design customized solutions based on business needs. Hassle-free deployment with professional execution." 
    },

    { 
      icon: <FaHdd />, 
      title: "Storage Accessories", 
      text: "We supply reliable storage solutions such as pen drives, memory cards, SSDs and backup devices. Our products ensure data safety and high performance. We also provide data backup and recovery support. Quality accessories from trusted brands are available." 
    },

    { 
      icon: <FaShoppingCart />, 
      title: "Sales & Purchasing", 
      text: "We deal in new and refurbished laptops, desktops and IT hardware at competitive prices. All products are quality checked and come with warranty support. We assist in selecting the right device for your business needs. Best value solutions for every budget." 
    },
  ];

  return (
    <section className="unique-services">
      <div className="container">

        {/* HEADER */}
        <div className="unique-head">
          <span className="section-tag">SERVICES</span>
          <h2 className="section-title">Next-Gen IT Services For Your Business</h2>
          <p className="section-sub">
            Viresani Technologies Pvt Ltd delivers future-ready
            IT repair, networking and hardware solutions.
          </p>
        </div>

        {/* GRID */}
        <div className="unique-grid">
          {data.map((item, i) => (
            <div className="unique-card" key={i}>
              <div className="icon-wrap">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
