
// import { useNavigate } from "react-router-dom";

// export default function Card({ title, description, fee, slug, image }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       onClick={() => navigate(`/register/${slug}`)}
//       className="bg-black border border-yellow-600 rounded-lg overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20"
//     >
      
//       <img 
//         src={image} 
//         alt={title}
//         className="w-full h-48 object-cover"
//       />

//       <div className="p-5">
//         <h3 className="text-yellow-500 text-xl font-bold mb-2">
//           {title}
//         </h3>

//         <p className="text-gray-400 text-sm mb-3">
//           {description}
//         </p>

//         <p className="text-yellow-400 font-semibold mb-4">
//           Entry Fee: ₹{fee}
//         </p>

//         <button className="bg-yellow-500 text-black px-4 py-2 font-bold hover:bg-yellow-600">
//           Register Now
//         </button>
//       </div>

//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";

export default function Card({ title, description, fee, slug, image }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300">

      {/* Image Section */}
      <div className="relative">
        <img 
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />

        {/* Date Badge */}
        <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 text-sm font-bold">
          MAR 6-7
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-gray-100 p-6">
        <h4 className="text-orange-600 font-bold tracking-widest text-sm mb-2">
          TECH
        </h4>

        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          {title}
        </h3>

        <p className="text-gray-600 text-sm mb-6">
          {description}
        </p>

        <hr className="mb-4" />

        <div className="flex justify-between items-center">
          <span className="text-gray-500 font-medium">
            CSE Department
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/event/${slug}`);
            }}
            className="text-orange-600 font-bold tracking-wide hover:underline"
          >
            EXPLORE
          </button>
        </div>
      </div>
    </div>
  );
}