export function Frame4KPICard({ onNavigate }: { onNavigate?: (frame: number) => void }) {
  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center p-8">
      {/* Background Context */}
      <div className="absolute inset-8 border border-gray-400 bg-white opacity-50">
        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="h-32 border border-gray-300 bg-gray-50"></div>
              <div className="h-32 border border-gray-300 bg-gray-50"></div>
            </div>
            <div className="space-y-4">
              <div className="h-32 border border-gray-300 bg-gray-50"></div>
              <div className="h-32 border border-gray-300 bg-gray-50"></div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Time-Lapse Card */}
      <div className="relative z-10 w-full max-w-lg border-2 border-gray-900 bg-white shadow-xl">
        {/* Header */}
        <div className="border-b border-gray-300 p-4 bg-gray-50 flex items-center justify-between">
          <h2 className="text-gray-900">Outcome Snapshot</h2>
          <button
            onClick={() => onNavigate?.(2)}
            className="w-6 h-6 border border-gray-400 flex items-center justify-center text-xs hover:bg-gray-100 bg-white"
          >
            ×
          </button>
        </div>

        {/* Metrics */}
        <div className="p-6 space-y-6">
          {/* Lead-to-Appointment */}
          <div className="border border-gray-300 p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900">Lead-to-Appointment</h3>
              <div className="text-xs text-gray-500">TIME REDUCTION</div>
            </div>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">Before</div>
                <div className="text-gray-900">10 hours</div>
              </div>
              <div className="text-gray-400">→</div>
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">After</div>
                <div className="text-gray-900">60 seconds</div>
              </div>
            </div>
            <div className="h-8 bg-white border border-gray-300 relative">
              <div className="absolute inset-0 flex">
                <div className="w-1/12 bg-gray-900"></div>
                <div className="flex-1 bg-gray-200"></div>
              </div>
            </div>
          </div>

          {/* No-Show Rate */}
          <div className="border border-gray-300 p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900">No-Show Rate</h3>
              <div className="text-xs text-gray-500">REDUCTION</div>
            </div>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">Before</div>
                <div className="text-gray-900">18%</div>
              </div>
              <div className="text-gray-400">→</div>
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">After</div>
                <div className="text-gray-900">6%</div>
              </div>
            </div>
            <div className="flex gap-1 h-8">
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i}
                  className={`flex-1 border border-gray-300 ${
                    i < 6 ? 'bg-gray-900' : i < 18 ? 'bg-gray-200' : 'bg-gray-200'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Referral Leakage */}
          <div className="border border-gray-300 p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900">Referral Leakage</h3>
              <div className="text-xs text-gray-500">IMPROVEMENT</div>
            </div>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">Reduction</div>
                <div className="text-gray-900">−25%</div>
              </div>
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">Revenue Impact</div>
                <div className="text-gray-900">$48K/mo</div>
              </div>
            </div>
            <div className="h-24 border border-gray-300 bg-white relative">
              {/* Simple Sparkline */}
              <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                <polyline
                  points="0,60 25,58 50,52 75,48 100,40 125,35 150,30 175,28 200,25"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2"
                />
                <polyline
                  points="0,60 25,58 50,52 75,48 100,40 125,35 150,30 175,28 200,25 200,80 0,80"
                  fill="#e5e5e5"
                  opacity="0.3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-300 p-4 bg-white">
          <p className="text-xs text-gray-500 text-center">
            Data based on 30-day rolling average • Last updated: Nov 19, 2025
          </p>
        </div>
      </div>
    </div>
  );
}