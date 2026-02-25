import { Award, Users, Trophy, Target, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Section from '../components/Section';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      sport: 'Basketball',
      text: 'NP Sports Academy transformed my game completely. The coaches are world-class and the facilities are outstanding!',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Michael Chen',
      sport: 'Football',
      text: 'The training programs here are intense but incredibly effective. I\'ve seen massive improvements in my performance.',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Emma Rodriguez',
      sport: 'Cricket',
      text: 'Best decision I ever made! The personalized attention and professional environment helped me achieve my goals.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <>
      <div
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-blue-900 opacity-75"></div>
        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Excellence in Sports Training
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up-delay">
            Transform Your Potential into Performance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
            <Button size="lg" onClick={() => onNavigate('register')}>
              Join Now
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate('programs')}>
              View Programs
            </Button>
          </div>
        </div>
      </div>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Welcome to NP Sports Academy</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are dedicated to nurturing athletic talent through professional training, state-of-the-art facilities,
            and a commitment to excellence. Our programs are designed to help athletes of all levels reach their full potential.
          </p>
        </div>
      </Section>

      <Section dark>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-300 text-lg">What makes us the premier choice for athletic development</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card hover>
            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Expert Coaches</h3>
              <p className="text-gray-600">
                Learn from certified professionals with years of experience in competitive sports
              </p>
            </div>
          </Card>

          <Card hover>
            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Modern Facilities</h3>
              <p className="text-gray-600">
                Train with cutting-edge equipment and world-class sports infrastructure
              </p>
            </div>
          </Card>

          <Card hover>
            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Proven Results</h3>
              <p className="text-gray-600">
                100+ athletes competing at national and international levels
              </p>
            </div>
          </Card>

          <Card hover>
            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Personalized Training</h3>
              <p className="text-gray-600">
                Customized programs tailored to individual goals and skill levels
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">What Our Athletes Say</h2>
          <p className="text-gray-600 text-lg">Hear from those who have experienced our training</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Card className="text-center p-12">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
              />
              <p className="text-lg text-gray-700 mb-6 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <h4 className="text-xl font-bold text-blue-900">
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-orange-500 font-semibold">
                {testimonials[currentTestimonial].sport}
              </p>
            </Card>

            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </Section>

      <Section dark className="text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
        <p className="text-xl text-gray-300 mb-8">
          Join hundreds of athletes who have transformed their game with us
        </p>
        <Button size="lg" onClick={() => onNavigate('register')}>
          Register Now
        </Button>
      </Section>
    </>
  );
}
