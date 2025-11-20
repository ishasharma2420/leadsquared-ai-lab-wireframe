import { useState } from 'react';
import { Frame1Landing } from './components/Frame1Landing';
import { Frame2OrchestratorStudio } from './components/Frame2OrchestratorStudio';
import { Frame3ComplianceLens } from './components/Frame3ComplianceLens';
import { Frame4KPICard } from './components/Frame4KPICard';
import { Frame5LabReport } from './components/Frame5LabReport';

export default function App() {
  const [currentFrame, setCurrentFrame] = useState(1);

  const frames = [
    { id: 1, name: 'Landing Page', component: Frame1Landing },
    { id: 2, name: 'Orchestration Studio', component: Frame2OrchestratorStudio },
    { id: 3, name: 'Compliance Lens', component: Frame3ComplianceLens },
    { id: 4, name: 'KPI Card', component: Frame4KPICard },
    { id: 5, name: 'Lab Report', component: Frame5LabReport },
  ];

  const CurrentFrameComponent = frames.find(f => f.id === currentFrame)?.component || Frame1Landing;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Frame Navigation */}
      <div className="bg-white border-b border-gray-300 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-gray-900 mr-4">Frame Navigator:</span>
          {frames.map((frame) => (
            <button
              key={frame.id}
              onClick={() => setCurrentFrame(frame.id)}
              className={`px-4 py-2 border border-gray-400 ${
                currentFrame === frame.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              {frame.id}. {frame.name}
            </button>
          ))}
        </div>
      </div>

      {/* Frame Content */}
      <CurrentFrameComponent onNavigate={setCurrentFrame} />
    </div>
  );
}