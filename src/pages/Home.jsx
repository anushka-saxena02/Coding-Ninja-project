import Certificate from "../Data/Certificate"

  const coursesList=[
  {
    id: "Fullstack",
    title: "Full Stack Web Development",
    details: "HTML, CSS, JS, React, Node, Database.",
    price: "₹9999",
    duration:"6 Months"
  },
  {
    id:"Data Analytics",
    title:"Data Analytics for beginner",
    details:"Excel , SQL,Power BI ,Python,Statistics",
    price:"₹6000",
        duration:"5 Months"
  },
  {
    id: "DSA",
    title: "Data Structures & Algorithms",
    details: "Array, Stack, Queue, Trees.",
    price: "₹7999",
        duration:"5 Months"

  },
  {
    id: "Java",
    title: "Java for beginner",
    details: "Java basics + projects.",
    price: "₹4999",
        duration:"5 Months"

  }
]


function Home() {
  return (
    
  <>
    <div className="flex items-center justify-center min-h-screen bg-gray-900 min-w-screen w-full">
        <div className="text-center px-4">
        <p className="text-blue-400 text-sm mb-3 ">Restricted by opportunities?</p>
        <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">Get the tech career <br/> you deserve. Faster</h1>
        <p className="text-gray-400 mb-6"> Structured coding courses that get you there faster with confidence.</p>
        <button className="bg-orange-500 hover:bg-orange-700 text-white px-6 py-3 rounded font-semibold
         shadow-lg hover:rounded-none">Explore offering</button>
    </div>
    </div>
          <div className="min-h-screen bg-gray-100 p-10 pt-20 min-w-screen py-20 w-full">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Job Bootcamp Courses
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {coursesList.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-gray-900">
              {course.title}
            </h3>
          <p className="text-gray-600 mt-3 ">{course.details}</p>
          <p className=" text-blue-500 font-semibold ">{course.price}</p>
            <p className="text-gray-600 mt-2">Duration: {course.duration}</p>
            <button className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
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
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
              Download Certificate
            </button>
          </div>
        ))}
      </div>
    </div>

    
     
    
  </>
    
  )
}

export default Home