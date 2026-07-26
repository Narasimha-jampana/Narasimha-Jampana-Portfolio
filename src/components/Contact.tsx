import { useState } from 'react';
import { Mail, Send, Briefcase, Github, Linkedin, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter your name.",
        variant: "destructive"
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.subject.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a subject for your message.",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter your message.",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:narasimhajampana12@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;

      toast({
        title: "Message Ready!",
        description: "Opening your email app to dispatch your message to narasimhajampana12@gmail.com."
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Let's Connect &amp; Work Together
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Actively seeking Python &amp; Full-Stack Engineering internship opportunities. Feel free to reach out directly or send a message!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left Column: Internship Info & Social Profiles */}
        <div className="space-y-8">
          {/* Internship Status Card */}
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-lg border-slate-700/50">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">Seeking Internships</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Currently pursuing B.Tech in CSE (AI &amp; ML). Ready to contribute Python backend, React frontend, and AI integration skills to high-impact projects.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="w-4 h-4 text-blue-400 mr-3" />
                  <span>Available for immediate software engineering internships</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="w-4 h-4 text-cyan-400 mr-3" />
                  <span>Experience with Python, React, Flask, Firebase &amp; OpenAI API</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="w-4 h-4 text-purple-400 mr-3" />
                  <span>Active problem solver on LeetCode &amp; HackerRank</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferred Contact Card */}
          <Card className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mr-4">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">Direct Email</h3>
              </div>
              <p className="text-gray-300 mb-6 text-sm">
                Feel free to email me directly for opportunity inquiries or technical discussions:
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-700/40 rounded-lg border border-slate-600/50 gap-4">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-blue-400 mr-3 shrink-0" />
                  <span className="text-white font-medium text-sm sm:text-base break-all">
                    narasimhajampana12@gmail.com
                  </span>
                </div>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium shrink-0" 
                  onClick={() => window.location.href = 'mailto:narasimhajampana12@gmail.com'}
                >
                  Send Email
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Social Profiles Card */}
          <Card className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Connect Across Platforms</h4>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://github.com/Narasimha-jampana" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center p-3 bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/50 rounded-xl text-gray-200 hover:text-blue-400 transition-all duration-300 font-medium text-sm"
                >
                  <Github className="h-5 w-5 mr-2" /> GitHub Profile
                </a>
                <a 
                  href="https://www.linkedin.com/in/subba-narasimha-reddy-jampana-a059b6343" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center p-3 bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/50 rounded-xl text-gray-200 hover:text-cyan-400 transition-all duration-300 font-medium text-sm"
                >
                  <Linkedin className="h-5 w-5 mr-2" /> LinkedIn Profile
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <Card className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <Input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500" 
                    placeholder="Subba Narasimha" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <Input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500" 
                    placeholder="name@example.com" 
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject <span className="text-rose-400">*</span>
                </label>
                <Input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleInputChange} 
                  className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500" 
                  placeholder="Internship Opportunity / Project Discussion" 
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message <span className="text-rose-400">*</span>
                </label>
                <Textarea 
                  id="message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleInputChange} 
                  rows={6} 
                  className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500 resize-none" 
                  placeholder="Hello! I would like to discuss an opportunity..." 
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Preparing Email...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;