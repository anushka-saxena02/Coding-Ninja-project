const Courses =()=>{ 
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


return(
  <>
  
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
            <button  className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-800 hover:rounded-2xl">
           Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
    </>

)
}

export default Courses;