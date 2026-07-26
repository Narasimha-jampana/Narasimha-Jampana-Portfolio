import { useState, useEffect, useRef } from 'react';
import { Code2, Globe, Database, Terminal, Cpu, Layers, GitBranch, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface SkillItem {
  name: string;
  level: number; // 0-100
  badge: 'Advanced' | 'Intermediate' | 'Foundational';
  category: string;
  icon: React.ReactNode;
  color: string;
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Core Languages & Frontend",
      icon: <Globe className="h-5 w-5 text-blue-400" />,
      skills: [
        { name: "Python", level: 85, badge: "Advanced", icon: <Code2 className="h-4 w-4 text-blue-400" />, color: "from-blue-500 to-cyan-500" },
        { name: "JavaScript", level: 80, badge: "Intermediate", icon: <Code2 className="h-4 w-4 text-yellow-400" />, color: "from-yellow-500 to-amber-500" },
        { name: "React", level: 78, badge: "Intermediate", icon: <Layers className="h-4 w-4 text-cyan-400" />, color: "from-cyan-500 to-blue-500" },
        { name: "HTML5 / CSS3", level: 85, badge: "Advanced", icon: <Globe className="h-4 w-4 text-orange-400" />, color: "from-orange-500 to-rose-500" },
        { name: "Tailwind CSS", level: 82, badge: "Intermediate", icon: <Globe className="h-4 w-4 text-teal-400" />, color: "from-teal-500 to-emerald-500" },
      ]
    },
    {
      title: "Backend, Cloud & AI Integration",
      icon: <Cpu className="h-5 w-5 text-purple-400" />,
      skills: [
        { name: "Firebase", level: 80, badge: "Intermediate", icon: <Database className="h-4 w-4 text-amber-400" />, color: "from-amber-500 to-orange-500" },
        { name: "Flask & REST APIs", level: 75, badge: "Intermediate", icon: <Terminal className="h-4 w-4 text-emerald-400" />, color: "from-emerald-500 to-teal-500" },
        { name: "OpenAI API", level: 80, badge: "Intermediate", icon: <Sparkles className="h-4 w-4 text-purple-400" />, color: "from-purple-500 to-indigo-500" },
        { name: "Git & GitHub", level: 85, badge: "Advanced", icon: <GitBranch className="h-4 w-4 text-rose-400" />, color: "from-rose-500 to-pink-500" },
      ]
    },
    {
      title: "Computer Science & Problem Solving",
      icon: <Terminal className="h-5 w-5 text-green-400" />,
      skills: [
        { name: "Data Structures & Algorithms", level: 80, badge: "Intermediate", icon: <Code2 className="h-4 w-4 text-green-400" />, color: "from-green-500 to-emerald-600" },
        { name: "Object-Oriented Programming (Python / Java)", level: 80, badge: "Intermediate", icon: <Code2 className="h-4 w-4 text-indigo-400" />, color: "from-indigo-500 to-purple-600" },
      ]
    }
  ];

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'Advanced':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Intermediate':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600';
    }
  };

  return (
    <div ref={sectionRef} className="container mx-auto px-6 max-w-6xl">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Technical Skills &amp; Stack
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          An honest breakdown of my technical capabilities, frameworks, and tools derived from building production web applications.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {skillCategories.map((category, idx) => (
          <Card key={idx} className="bg-slate-800/50 backdrop-blur-lg border-slate-700/50 hover:border-blue-500/40 transition-all duration-300 h-full flex flex-col justify-between">
            <CardContent className="p-6">
              <div className="flex items-center mb-6 pb-4 border-b border-slate-700/50">
                <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center mr-3">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        {skill.icon}
                        <span className="font-medium text-gray-200">{skill.name}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyle(skill.badge)}`}>
                        {skill.badge}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2.5 bg-slate-700/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Currently Learning Section - Properly Spaced Container */}
      <Card className="bg-gradient-to-r from-slate-800/60 to-slate-800/40 backdrop-blur-lg border-slate-700/50">
        <CardContent className="p-8 text-center">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-cyan-400" />
            Currently Expanding Technical Expertise In:
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium">
              TypeScript &amp; Advanced React Hooks
            </span>
            <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
              Scalable Microservices Architecture
            </span>
            <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm font-medium">
              Machine Learning Model Deployment
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Skills;
