import React from 'react';

const Skills = () => {
  return (
    <section className="my-12">
      <h2 className="text-3xl font-semibold text-blue-600">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <h3 className="text-xl font-bold">Technical</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>HTML, CSS, JavaScript</li>
            <li>React (beginner)</li>
            <li>Tailwind CSS(beginner)</li>
            <li>Git/GitHub(beginner)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold">Soft Skills</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Problem-solving</li>
            <li>Team collaboration</li>
            <li>Communication</li>
            <li>Time management</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;



