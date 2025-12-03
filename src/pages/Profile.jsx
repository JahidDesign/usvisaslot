import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
} from "react-icons/fa";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const text = {
    title: "User Profile",
    name: "Name",
    email: "Email",
    phone: "Phone",
    location: "Location",
    about: "About",
    notAvailable: "Not Provided",
    defaultAbout:
      "User of the US Visa Slot Snatcher v3 UI concept. Managing accounts and monitoring visa appointment slots.",
  };

  return (
    <section
      className="min-h-screen bg-slate-950 py-10 px-4"
      aria-label={text.title}
    >
      <div className="max-w-4xl mx-auto bg-slate-900 rounded-xl shadow-xl overflow-hidden border border-slate-800">
        {/* Cover Banner */}
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/1181352/pexels-photo-1181352.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Profile Cover"
            className="w-full h-56 object-cover opacity-70"
          />

          <div className="absolute -bottom-14 left-6">
            <img
              src={user?.photoURL || "/default-avatar.png"}
              alt={user?.displayName || text.notAvailable}
              className="w-28 h-28 rounded-full border-4 border-slate-900 object-cover shadow-lg"
            />
          </div>
        </div>

        {/* User Info */}
        <div className="pt-20 px-6 pb-10 text-slate-200">
          <h2 className="text-3xl font-bold text-white">
            {user?.displayName || text.notAvailable}
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            {text.about}: {text.defaultAbout}
          </p>

          {/* Contact Block */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <p>
              <FaEnvelope className="inline mr-2 text-sky-400" />
              {text.email}: {user?.email || text.notAvailable}
            </p>

            <p>
              <FaPhone className="inline mr-2 text-emerald-400" />
              {text.phone}: {user?.phoneNumber || text.notAvailable}
            </p>

            <p>
              <FaMapMarkerAlt className="inline mr-2 text-pink-400" />
              {text.location}: Not Set
            </p>
          </div>

          {/* Social Media */}
          <div className="mt-6 flex space-x-5">
            <a
              href="#"
              className="text-sky-400 hover:text-sky-300 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="#"
              className="text-blue-500 hover:text-blue-400 transition"
              aria-label="Facebook"
            >
              <FaFacebook size={20} />
            </a>

            <a
              href="#"
              className="text-sky-500 hover:text-sky-400 transition"
              aria-label="Twitter"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
