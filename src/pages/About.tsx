import { Target, Eye, Heart } from 'lucide-react';
import Card from '../components/Card';
import Section from '../components/Section';

export default function About() {
  const coaches = [
    {
      name: 'David Martinez',
      role: 'Head Coach - Football',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: '15+ years coaching experience, Former national team player'
    },
    {
      name: 'Lisa Thompson',
      role: 'Senior Coach - Basketball',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Olympic medalist, 10 years professional coaching'
    },
    {
      name: 'Raj Patel',
      role: 'Head Coach - Cricket',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'International cricket coach, Former first-class cricketer'
    },
    {
      name: 'Amanda Williams',
      role: 'Fitness Director',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Sports science specialist, Certified strength & conditioning coach'
    }
  ];

  return (
    <>
      <div
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-blue-900 opacity-75"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold">About Us</h1>
          <p className="text-xl mt-4">Building Champions, One Athlete at a Time</p>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">Our Story</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Founded in 2005, NP Sports Academy has been at the forefront of athletic development,
            producing world-class athletes across multiple disciplines. Our journey began with a simple
            vision: to create an environment where talent meets opportunity, and dedication meets excellence.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Today, we stand proud as one of the premier sports academies in the region, with state-of-the-art
            facilities, internationally certified coaches, and a track record of success that speaks for itself.
            Our alumni compete at the highest levels, representing their countries and making us proud every day.
          </p>
        </div>
      </Section>

      <Section dark>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-300">
              To develop well-rounded athletes who excel not only in sports but also in character,
              discipline, and leadership both on and off the field.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-300">
              To be the leading sports academy recognized globally for producing champions who inspire
              the next generation of athletes.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Values</h3>
            <p className="text-gray-300">
              Excellence, integrity, teamwork, and perseverance form the foundation of everything we do
              at NP Sports Academy.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Meet Our Coaches</h2>
          <p className="text-lg text-gray-600">World-class professionals dedicated to your success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coaches.map((coach, index) => (
            <Card key={index} hover>
              <div className="text-center">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-blue-900 mb-1">{coach.name}</h3>
                <p className="text-orange-500 font-semibold mb-3">{coach.role}</p>
                <p className="text-gray-600 text-sm">{coach.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-gray-100">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-8">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <p className="text-5xl font-bold text-orange-500 mb-2">500+</p>
              <p className="text-xl text-gray-700">Students Trained</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-orange-500 mb-2">50+</p>
              <p className="text-xl text-gray-700">National Champions</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-orange-500 mb-2">15+</p>
              <p className="text-xl text-gray-700">International Players</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-orange-500 mb-2">20+</p>
              <p className="text-xl text-gray-700">Years of Excellence</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
