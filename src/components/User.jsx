import {
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";

function User({
  id,
  name,
  username,
  email,
  phone,
  website,
  company,
  city,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      <img
        src={`https://i.pravatar.cc/400?img=${id}`}
        alt={name}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-800">
          {name}
        </h2>

        <p className="text-gray-500 mb-5">@{username}</p>

        <div className="space-y-3">

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-blue-500" />
            <span>{email}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaPhone className="text-green-500" />
            <span>{phone}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaGlobe className="text-purple-500" />
            <span>{website}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-red-500" />
            <span>{city}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaBuilding className="text-yellow-500" />
            <span>{company}</span>
          </div>

        </div>

        <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
          View Profile
        </button>

      </div>
    </div>
  );
}

export default User;