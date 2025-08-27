import React from 'react'
import Certificate from '../Data/Certificate'

function  CertificateDetail() {
  return (
        <div className="min-h-screen bg-gray-50 p-6 w-full min-w-screen">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        Certificates
      </h1>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Certificate.map((cert) => (
          <div
            key={cert.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {cert.title}
            </h2>
            <p className="text-gray-600 mb-2">{cert.details}</p>
            <p className="font-medium text-gray-800">
              Issued By: {cert.issuedBy}
            </p>
            <p className="font-bold text-blue-500 mb-4">
              Validity: {cert.validity}
            </p>
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg
             hover:bg-blue-600 transition hover:rounded-4xl">
              Download Certificate
            </button>
          </div>
        ))}
      </div>
    </div>

  )
}

export default CertificateDetail;