import { Clock, Users, Calendar } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Section from '../components/Section';

interface ProgramsProps {
  onNavigate: (page: string) => void;
}

export default function Programs({ onNavigate }: ProgramsProps) {
  const programs = [
    {
      name: 'Football',
      image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Professional football training with focus on technical skills, tactics, and physical conditioning.',
      duration: '3 months',
      sessions: '3 per week',
      groupSize: '15-20 players'
    },
    {
      name: 'Basketball',
      image: 'https://images.pexels.com/photos/1544775/pexels-photo-1544775.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Comprehensive basketball program covering shooting, dribbling, defense, and team strategies.',
      duration: '3 months',
      sessions: '3 per week',
      groupSize: '12-16 players'
    },
    {
      name: 'Cricket',
      image: 'https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete cricket coaching including batting, bowling, fielding, and match strategies.',
      duration: '4 months',
      sessions: '4 per week',
      groupSize: '15-20 players'
    },
    {
      name: 'Tennis',
      image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Individual and group tennis coaching focusing on technique, footwork, and mental game.',
      duration: '3 months',
      sessions: '3 per week',
      groupSize: '8-12 players'
    },
    {
      name: 'Athletics',
      image: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Track and field training including sprinting, jumping, throwing, and endurance events.',
      duration: '3 months',
      sessions: '4 per week',
      groupSize: '15-20 athletes'
    },
    {
      name: 'Swimming',
      image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Professional swimming coaching for all strokes, diving, and competitive swimming techniques.',
      duration: '3 months',
      sessions: '4 per week',
      groupSize: '10-15 swimmers'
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
          <h1 className="text-5xl md:text-6xl font-bold">Our Programs</h1>
          <p className="text-xl mt-4">Choose Your Path to Excellence</p>
        </div>
      </div>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Training Programs</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive training programs across multiple sports disciplines. Each program
            is designed by experts and tailored to develop skills at all levels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} hover>
              <img
                src={program.image}
                alt={program.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{program.name}</h3>
              <p className="text-gray-600 mb-4">{program.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-5 h-5 text-orange-500 mr-2" />
                  <span className="text-sm">Duration: {program.duration}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="w-5 h-5 text-orange-500 mr-2" />
                  <span className="text-sm">Sessions: {program.sessions}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Users className="w-5 h-5 text-orange-500 mr-2" />
                  <span className="text-sm">Group Size: {program.groupSize}</span>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={() => onNavigate('register')}
              >
                Enroll Now
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">What's Included?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Professional Coaching</h3>
              <p className="text-gray-300">
                Learn from certified coaches with international experience
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Modern Equipment</h3>
              <p className="text-gray-300">
                Access to top-quality sports equipment and training gear
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Performance Tracking</h3>
              <p className="text-gray-300">
                Regular assessments and personalized feedback on your progress
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="text-center">
        <h2 className="text-4xl font-bold text-blue-900 mb-6">Ready to Join?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Take the first step towards achieving your athletic goals
        </p>
        <Button size="lg" onClick={() => onNavigate('register')}>
          Register Now
        </Button>
      </Section>
    </>
  );
}
