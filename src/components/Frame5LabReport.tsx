export function Frame5LabReport({ onNavigate }: { onNavigate?: (frame: number) => void }) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto border-2 border-gray-900 bg-white shadow-lg">
        {/* Header */}
        <div className="border-b-2 border-gray-900 p-8 bg-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-gray-900 mb-2">AI Lab Report – Summary</h1>
              <p className="text-gray-600">LeadSquared AI Lab · Orchestration Studio</p>
            </div>
            <div className="border border-gray-400 px-4 py-2 bg-gray-50 text-sm">
              Report ID: LAB-2025-11-19
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Journey:</span>
              <span className="text-gray-900 ml-2">Healthcare</span>
            </div>
            <div>
              <span className="text-gray-500">Use Case:</span>
              <span className="text-gray-900 ml-2">60 Seconds to Scheduled</span>
            </div>
            <div>
              <span className="text-gray-500">Date:</span>
              <span className="text-gray-900 ml-2">Nov 19, 2025</span>
            </div>
          </div>
        </div>

        {/* Journey Selected */}
        <div className="border-b border-gray-300 p-8">
          <h2 className="text-gray-900 mb-4">Journey Selected</h2>
          <div className="border border-gray-300 p-4 bg-gray-50">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Vertical</div>
                <div className="text-gray-900">Healthcare – Patient Acquisition</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Scenario</div>
                <div className="text-gray-900">New patient inquiry → Scheduled appointment</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Start Point</div>
                <div className="text-gray-900">Web form submission at 10:40 AM</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">End Point</div>
                <div className="text-gray-900">Confirmed appointment at 10:47 AM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Steps Taken by Agents */}
        <div className="border-b border-gray-300 p-8">
          <h2 className="text-gray-900 mb-4">Steps Taken by Agents</h2>
          <div className="space-y-3">
            {[
              {
                step: '1',
                agent: 'Intake Copilot',
                action: 'Captured patient details and initial intent from web form',
                time: '10:40 AM',
              },
              {
                step: '2',
                agent: 'Intent Detection Agent',
                action: 'Identified primary intent: Schedule appointment (confidence: 94%)',
                time: '10:41 AM',
              },
              {
                step: '3',
                agent: 'Eligibility Agent',
                action: 'Verified insurance coverage with Blue Cross provider network',
                time: '10:42 AM',
              },
              {
                step: '4',
                agent: 'Risk Scoring Agent',
                action: 'Calculated lead quality score: 87/100 (high priority)',
                time: '10:43 AM',
              },
              {
                step: '5',
                agent: 'Scheduling Agent',
                action: 'Matched availability, preferences, and provider specialization',
                time: '10:45 AM',
              },
              {
                step: '6',
                agent: 'Confirmation Agent',
                action: 'Sent multi-channel confirmation (email, SMS, calendar)',
                time: '10:47 AM',
              },
              {
                step: '7',
                agent: 'No-Show Prevention Agent',
                action: 'Scheduled reminder sequence and monitoring',
                time: '10:47 AM',
              },
            ].map((item) => (
              <div key={item.step} className="border border-gray-300 bg-white">
                <div className="flex gap-4 p-4">
                  <div className="w-8 h-8 border-2 border-gray-900 bg-gray-900 text-white flex items-center justify-center flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-gray-900">{item.agent}</h3>
                      <span className="text-xs text-gray-500">{item.time}</span>
                    </div>
                    <p className="text-sm text-gray-700">{item.action}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* KPI Impact */}
        <div className="border-b border-gray-300 p-8">
          <h2 className="text-gray-900 mb-4">KPI Impact</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-gray-300 p-4 bg-gray-50">
              <div className="text-xs text-gray-500 mb-2">PROCESS EFFICIENCY</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Lead-to-Appointment Time</span>
                  <span className="text-gray-900">10 hrs → 7 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Staff Touch Points</span>
                  <span className="text-gray-900">4 → 0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Manual Effort Saved</span>
                  <span className="text-gray-900">98%</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-300 p-4 bg-gray-50">
              <div className="text-xs text-gray-500 mb-2">BUSINESS OUTCOMES</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Conversion Rate</span>
                  <span className="text-gray-900">42% → 76%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">No-Show Probability</span>
                  <span className="text-gray-900">18% → 6%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Revenue per Lead</span>
                  <span className="text-gray-900">+81%</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-300 p-4 bg-gray-50">
              <div className="text-xs text-gray-500 mb-2">COMPLIANCE</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-gray-900 bg-gray-900 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">HIPAA compliance verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-gray-900 bg-gray-900 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Patient consent captured</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-gray-900 bg-gray-900 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Full audit trail generated</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-300 p-4 bg-gray-50">
              <div className="text-xs text-gray-500 mb-2">PROJECTED ANNUAL VALUE</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Time Savings</span>
                  <span className="text-gray-900">2,400 hrs/year</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Cost Reduction</span>
                  <span className="text-gray-900">$120K/year</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Revenue Impact</span>
                  <span className="text-gray-900">$580K/year</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-gray-50 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Generated by LeadSquared AI Lab · Orchestration Studio v2.4
          </div>
          <button className="border-2 border-gray-900 bg-gray-900 text-white px-6 py-3 hover:bg-gray-800">
            Download PDF Report
          </button>
        </div>
      </div>
    </div>
  );
}