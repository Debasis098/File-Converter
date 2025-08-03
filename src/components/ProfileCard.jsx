import React from 'react';
import '../styles/Profile.css'
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { FaInstagram } from "react-icons/fa";

const ProfileCard = ({
  name,
  email,
  description,
  github,
  linkedin,
  twitter,
  instagram,
  image,
  delay,
}) => {
  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="imgBx">
        <img
          src={
            image ||
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHNob3R8ZW58MHx8MHx8&w=1000&q=80'
          }
          alt="Profile"
        />
      </div>
      <div className="content text-gray-300">
        <div className="details">
          <h2>
            {name}
            <br />
            <br />
            <span className='text-xl'>{description}</span>
          </h2>

          <div className="contactInfo mt-3 text-lg">
            <p>
              Email:{' '}
              <a href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          </div>
          <div className="socialLinks flex justify-center gap-5 mt-5 text-xl">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            )}
            {twitter && (
              <a href={twitter} target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
