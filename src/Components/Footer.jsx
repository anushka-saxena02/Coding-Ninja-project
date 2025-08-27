import React from 'react'

function Footer() {
  return (
        <footer className="bg-gray-900 text-gray-300 py-15 mt-10 min-w-screen min-h-screen ">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6 min-w-screen">
        <div>
          <h2 className="text-white font-semibold">Coding Ninjas</h2>
          <ul className="mt-3 space-y-2">
            <li>Careers</li>
            <li>Privacy policy</li>
            <li>Terms & conditions</li>
          </ul>
        </div>
        <div>
          <h2 className="text-white font-semibold">Products</h2>
          <ul className="mt-3 space-y-2">
            <li>Job Bootcamp</li>
            <li>Code 360</li>
            <li>Certifications</li>
          </ul>
        </div>
        <div>
          <h2 className="text-white font-semibold">Community</h2>
          <ul className="mt-3 space-y-2">
            <li>10X Club</li>
            <li>Student Chapters</li>
          </ul>
        </div>
        <div>
          <h2 className="text-white font-semibold">Contact</h2>
          <p>📞 1800-123-3598</p>
          <p>✉ contact@codingninjas.com</p>
        </div>
      </div>
      <p className="text-center mt-6 text-sm">© Sunrise Mentors Pvt. Ltd.</p>
    </footer>
  );
}
  


export default Footer;