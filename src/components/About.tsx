
import { GraduationCap, Code, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Personal Bio */}
        <Card className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4 overflow-hidden border border-blue-400/30">
                <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Personal Story</h3>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              As a dedicated Computer Science student, I'm passionate about solving problems through code.
              My journey began with curiosity about how software works, and it has evolved into a deep
              appreciation for programming and technology.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I believe in continuous learning and am always eager to take on new challenges that help
              me grow as a developer. My goal is to contribute meaningfully to projects while expanding
              my technical expertise.
            </p>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Education Timeline</h3>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-6">
                <h4 className="text-xl font-semibold text-blue-400 mb-1">
                  B.Tech in CSE (AI &amp; ML)
                </h4>
                <p className="text-cyan-300 font-medium text-sm mb-1">
                  Rajeev Gandhi Memorial College of Eng. &amp; Tech. | 2024 – 2028
                </p>
                <p className="text-gray-400 text-sm">
                  Specializing in Artificial Intelligence &amp; Machine Learning algorithms, advanced software development, and AI integrations. Expected Graduation: Mar 2028.
                </p>
              </div>
              <div className="border-l-4 border-cyan-500 pl-6">
                <h4 className="text-xl font-semibold text-cyan-400 mb-1">
                  Diploma in Computer Science Engineering
                </h4>
                <p className="text-cyan-300 font-medium text-sm mb-1">
                  SVCM Polytechnic, Badvel | 2022 – 2025
                </p>
                <p className="text-gray-400 text-sm">
                  Built strong core foundations in computer programming, web technologies, operating systems, and data structures.
                </p>
              </div>
              <div className="border-l-4 border-emerald-500 pl-6">
                <h4 className="text-xl font-semibold text-emerald-400 mb-1">
                  Secondary School Certificate (SSC)
                </h4>
                <p className="text-cyan-300 font-medium text-sm mb-1">
                  Montessori EM High School, Mydukur | 2021 – 2022
                </p>
                <p className="text-gray-400 text-sm">
                  Completed secondary education with top honors in mathematics and science.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Preview */}
      <div className="mt-16 text-center">
        <Card className="bg-slate-800/30 backdrop-blur-lg border-slate-700/50 max-w-4xl mx-auto">
          <CardContent className="p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mr-4">
                <Code className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Technical Stack Snapshot</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 font-medium text-sm">
                Python &amp; Flask APIs
              </span>
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 font-medium text-sm">
                JavaScript &amp; React
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 font-medium text-sm">
                Generative AI &amp; OpenAI Integration
              </span>
              <span className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-400 font-medium text-sm">
                Firebase &amp; Full-Stack Web Development
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

export default About;
