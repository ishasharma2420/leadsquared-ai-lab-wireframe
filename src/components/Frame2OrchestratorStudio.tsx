import { useState } from 'react';

export function Frame2OrchestratorStudio({ onNavigate }: { onNavigate?: (frame: number) => void }) {
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after');

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Bar - Telemetry Ribbon */}
      <div className="bg-white border-b border-gray-300 p-4">
        <div className="text-gray-500 text-xs mb-2">ORCHESTRATION TELEMETRY</div>
        {viewMode === 'after' ? (
          <div className="flex items-center gap-2">
            {[
              'Inquiry Received',
              'Intent Detected',
              'Eligibility Checked',
              'Risk Score Updated',
              'Nudge Sent',
              'Slot Booked',
              'Report Generated'
            ].map((event, i) => (
              <div key={i} className="flex items-center">
                <div className="border border-gray-400 px-3 py-1.5 bg-white text-xs text-gray-900">
                  {event}
                </div>
                {i < 6 && <div className="w-4 h-px bg-gray-400"></div>}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="border border-gray-400 px-3 py-1.5 bg-gray-200 text-xs text-gray-500">
              Manual entry logged
            </div>
            <div className="w-4 h-px bg-gray-400"></div>
            <div className="border border-gray-400 px-3 py-1.5 bg-gray-100 text-xs text-gray-400">
              Waiting for staff...
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Patient/Student View */}
        <div className="flex-1 border-r border-gray-300 p-6 overflow-auto bg-gray-50">
          <div className="text-gray-500 text-xs mb-4">PATIENT/STUDENT VIEW</div>
          
          {viewMode === 'after' ? (
            <>
              {/* Chat Bubble */}
              <div className="border border-gray-300 bg-white p-4 mb-4 max-w-md">
                <div className="text-xs text-gray-500 mb-2">CHAT INTERACTION</div>
                <div className="space-y-3">
                  <div className="bg-gray-100 p-3 rounded-sm">
                    <p className="text-sm text-gray-900">Hello! I'd like to schedule an appointment.</p>
                  </div>
                  <div className="bg-gray-900 text-white p-3 rounded-sm">
                    <p className="text-sm">I can help with that. What type of appointment do you need?</p>
                  </div>
                </div>
              </div>

              {/* Intake Form */}
              <div className="border border-gray-300 bg-white p-4 mb-4">
                <div className="text-xs text-gray-500 mb-3">INTAKE FORM</div>
                <div className="space-y-2">
                  <div className="border border-gray-300 p-2 bg-gray-50 text-sm text-gray-600">Name: John Doe</div>
                  <div className="border border-gray-300 p-2 bg-gray-50 text-sm text-gray-600">DOB: 05/12/1985</div>
                  <div className="border border-gray-300 p-2 bg-gray-50 text-sm text-gray-600">Insurance: Blue Cross</div>
                  <div className="border border-gray-300 p-2 bg-gray-50 text-sm text-gray-600">Reason: Annual Checkup</div>
                </div>
              </div>

              {/* Confirmation Card */}
              <div className="border-2 border-gray-900 bg-white p-4 mb-4">
                <div className="text-xs text-gray-500 mb-2">CONFIRMATION</div>
                <h3 className="text-gray-900 mb-2">Your appointment is scheduled!</h3>
                <p className="text-sm text-gray-700 mb-1">Dr. Sarah Johnson</p>
                <p className="text-sm text-gray-700 mb-1">Wednesday, Nov 27, 2025 at 2:30 PM</p>
                <p className="text-sm text-gray-700">Downtown Medical Center</p>
              </div>

              {/* Status Updates */}
              <div className="border border-gray-300 bg-white p-4">
                <div className="text-xs text-gray-500 mb-3">STATUS UPDATES</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                    <span className="text-sm text-gray-700">Confirmation email sent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                    <span className="text-sm text-gray-700">Calendar invite delivered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span className="text-sm text-gray-500">Reminder scheduled (24h before)</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Before State - Manual Process */}
              <div className="border border-gray-300 bg-white p-4 mb-4">
                <div className="text-xs text-gray-500 mb-2">VOICEMAIL MESSAGE</div>
                <div className="bg-gray-100 p-3 rounded-sm">
                  <p className="text-sm text-gray-600 italic">
                    "Hi, this is John Doe. I'm calling to schedule an appointment for an annual checkup. 
                    Please call me back at 555-0123. Thanks."
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Left at 10:40 AM</p>
                </div>
              </div>

              {/* Waiting State */}
              <div className="border border-gray-300 bg-yellow-50 p-4 mb-4">
                <div className="text-xs text-gray-500 mb-2">PENDING ACTION</div>
                <p className="text-sm text-gray-700 mb-2">Waiting for staff callback...</p>
                <p className="text-xs text-gray-500">In queue: Position #8</p>
                <p className="text-xs text-gray-500">Estimated wait: 4-6 hours</p>
              </div>

              {/* Paper Form */}
              <div className="border border-gray-300 bg-white p-4 mb-4">
                <div className="text-xs text-gray-500 mb-3">PAPER INTAKE FORM (TO BE COMPLETED)</div>
                <div className="space-y-2">
                  <div className="border border-dashed border-gray-300 p-2 bg-gray-50 text-sm text-gray-400">Name: ___________________</div>
                  <div className="border border-dashed border-gray-300 p-2 bg-gray-50 text-sm text-gray-400">DOB: ___________________</div>
                  <div className="border border-dashed border-gray-300 p-2 bg-gray-50 text-sm text-gray-400">Insurance: ___________________</div>
                  <div className="border border-dashed border-gray-300 p-2 bg-gray-50 text-sm text-gray-400">Reason: ___________________</div>
                </div>
              </div>

              {/* No Confirmation Yet */}
              <div className="border-2 border-gray-400 bg-gray-100 p-4">
                <div className="text-xs text-gray-500 mb-2">AWAITING CONFIRMATION</div>
                <p className="text-sm text-gray-600">No appointment scheduled yet</p>
                <p className="text-xs text-gray-500 mt-2">Staff will call back to confirm availability</p>
              </div>
            </>
          )}
        </div>

        {/* Right Side - Staff/Back Office View */}
        <div className="flex-1 p-6 overflow-auto bg-white">
          <div className="text-gray-500 text-xs mb-4">STAFF / BACK OFFICE VIEW</div>
          
          {viewMode === 'after' ? (
            <>
              {/* Lead Details */}
              <div className="border border-gray-300 p-4 mb-4 bg-gray-50">
                <div className="text-xs text-gray-500 mb-3">LEAD DETAILS</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-gray-500">ID:</span> <span className="text-gray-900">LD-8492</span></div>
                  <div><span className="text-gray-500">Source:</span> <span className="text-gray-900">Web Form</span></div>
                  <div><span className="text-gray-500">Stage:</span> <span className="text-gray-900">Scheduled</span></div>
                  <div><span className="text-gray-500">Score:</span> <span className="text-gray-900">87/100</span></div>
                </div>
              </div>

              {/* Appointment Calendar */}
              <div className="border border-gray-300 p-4 mb-4 bg-white">
                <div className="text-xs text-gray-500 mb-3">APPOINTMENT CALENDAR</div>
                <div className="grid grid-cols-7 gap-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-xs text-gray-500 text-center p-1">{day}</div>
                  ))}
                  {Array.from({ length: 14 }, (_, i) => (
                    <div key={i} className={`border border-gray-300 p-2 text-xs text-center ${i === 9 ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
                      {i + 18}
                    </div>
                  ))}
                </div>
              </div>

              {/* Referral Status */}
              <div className="border border-gray-300 p-4 mb-4 bg-gray-50">
                <div className="text-xs text-gray-500 mb-3">REFERRAL STATUS</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Primary Care → Cardiology</span>
                    <span className="text-gray-900">Active</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Referral ID: REF-4821</span>
                    <span>Nov 19, 2025</span>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              <div className="border border-gray-300 p-4 mb-4 bg-white">
                <div className="text-xs text-gray-500 mb-3">NOTES</div>
                <div className="border border-gray-300 p-3 bg-gray-50 text-sm text-gray-700 mb-2">
                  Patient prefers afternoon appointments
                </div>
                <button className="border border-gray-400 px-3 py-1.5 text-sm text-gray-900 bg-white hover:bg-gray-50">
                  + Add Note
                </button>
              </div>

              {/* Activity History */}
              <div className="border border-gray-300 p-4 bg-gray-50">
                <div className="text-xs text-gray-500 mb-3">ACTIVITY HISTORY</div>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:47 AM</span>
                    <span className="text-gray-700">Appointment scheduled by Scheduling Agent</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:45 AM</span>
                    <span className="text-gray-700">Eligibility verified</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:42 AM</span>
                    <span className="text-gray-700">Intent detected: Book appointment</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:40 AM</span>
                    <span className="text-gray-700">Inquiry received via chat</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Before State - Manual CRM */}
              <div className="border border-gray-300 p-4 mb-4 bg-gray-50">
                <div className="text-xs text-gray-500 mb-3">LEAD DETAILS</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-gray-500">ID:</span> <span className="text-gray-400">Pending</span></div>
                  <div><span className="text-gray-500">Source:</span> <span className="text-gray-900">Voicemail</span></div>
                  <div><span className="text-gray-500">Stage:</span> <span className="text-gray-400">New Lead</span></div>
                  <div><span className="text-gray-500">Score:</span> <span className="text-gray-400">N/A</span></div>
                </div>
              </div>

              {/* Manual Calendar - Showing Conflicts */}
              <div className="border border-gray-300 p-4 mb-4 bg-white">
                <div className="text-xs text-gray-500 mb-3">APPOINTMENT CALENDAR</div>
                <div className="grid grid-cols-7 gap-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-xs text-gray-500 text-center p-1">{day}</div>
                  ))}
                  {Array.from({ length: 14 }, (_, i) => (
                    <div key={i} className="border border-gray-300 p-2 text-xs text-center bg-gray-100 text-gray-400">
                      {i + 18}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Staff must manually check availability</p>
              </div>

              {/* Task Queue */}
              <div className="border border-gray-300 p-4 mb-4 bg-yellow-50">
                <div className="text-xs text-gray-500 mb-3">TASK QUEUE</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Return call: John Doe</span>
                    <span className="text-gray-900">High</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Verify insurance eligibility</span>
                    <span>Pending</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Send intake forms by mail</span>
                    <span>Pending</span>
                  </div>
                </div>
              </div>

              {/* Manual Notes */}
              <div className="border border-gray-300 p-4 mb-4 bg-white">
                <div className="text-xs text-gray-500 mb-3">NOTES</div>
                <div className="border border-gray-300 p-3 bg-gray-50 text-sm text-gray-500 mb-2 italic">
                  No notes yet - staff must call back first
                </div>
              </div>

              {/* Activity History - Sparse */}
              <div className="border border-gray-300 p-4 bg-gray-50">
                <div className="text-xs text-gray-500 mb-3">ACTIVITY HISTORY</div>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:40 AM</span>
                    <span className="text-gray-700">Voicemail received</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-gray-500">10:41 AM</span>
                    <span className="text-gray-500">Added to callback queue</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Drawer - Agent Console */}
        <div className="w-80 border-l border-gray-300 p-6 overflow-auto bg-white">
          <div className="text-gray-500 text-xs mb-4">AGENT CONSOLE</div>
          
          {viewMode === 'after' ? (
            <>
              {[
                { name: 'Intake Copilot', status: 'Completed' },
                { name: 'Scheduling Agent', status: 'Active' },
                { name: 'No-Show Agent', status: 'Monitoring' },
                { name: 'Analytics Agent', status: 'Running' }
              ].map((agent, i) => (
                <div key={i} className="border border-gray-300 p-4 mb-3 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-gray-900">{agent.name}</h3>
                    <span className="text-xs border border-gray-400 px-2 py-1 bg-white">{agent.status}</span>
                  </div>
                  <div className="space-y-2">
                    <button className="w-full border border-gray-400 px-3 py-2 text-sm text-gray-900 bg-white hover:bg-gray-100">
                      Run Agent
                    </button>
                    <button className="w-full border border-gray-400 px-3 py-2 text-sm text-gray-900 bg-white hover:bg-gray-100">
                      View Why
                    </button>
                    <button className="w-full border border-gray-400 px-3 py-2 text-sm text-gray-900 bg-white hover:bg-gray-100">
                      View Audit Log
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="border border-gray-300 p-4 mb-3 bg-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-500">Intake Copilot</h3>
                  <span className="text-xs border border-gray-300 px-2 py-1 bg-gray-200 text-gray-500">Disabled</span>
                </div>
                <p className="text-xs text-gray-500 italic">AI agents not available in manual mode</p>
              </div>
              <div className="border border-gray-300 p-4 mb-3 bg-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-500">Scheduling Agent</h3>
                  <span className="text-xs border border-gray-300 px-2 py-1 bg-gray-200 text-gray-500">Disabled</span>
                </div>
                <p className="text-xs text-gray-500 italic">Manual scheduling required</p>
              </div>
              <div className="border border-gray-300 p-4 mb-3 bg-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-500">No-Show Agent</h3>
                  <span className="text-xs border border-gray-300 px-2 py-1 bg-gray-200 text-gray-500">Disabled</span>
                </div>
                <p className="text-xs text-gray-500 italic">Manual reminders only</p>
              </div>
              <div className="border border-gray-300 p-4 mb-3 bg-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-500">Analytics Agent</h3>
                  <span className="text-xs border border-gray-300 px-2 py-1 bg-gray-200 text-gray-500">Disabled</span>
                </div>
                <p className="text-xs text-gray-500 italic">Manual reporting</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border-t border-gray-300 p-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button 
            onClick={() => setViewMode('before')}
            className={`px-6 py-2 ${
              viewMode === 'before' 
                ? 'border-2 border-gray-900 bg-gray-900 text-white' 
                : 'border border-gray-400 bg-white text-gray-900 hover:bg-gray-50'
            }`}
          >
            Before
          </button>
          <button 
            onClick={() => setViewMode('after')}
            className={`px-6 py-2 ${
              viewMode === 'after' 
                ? 'border-2 border-gray-900 bg-gray-900 text-white' 
                : 'border border-gray-400 bg-white text-gray-900 hover:bg-gray-50'
            }`}
          >
            After
          </button>
        </div>
        <div className="text-gray-700">
          {viewMode === 'after' ? (
            <>
              <span className="text-gray-500">Time saved:</span> 9.8 hours | <span className="text-gray-500">Revenue protected:</span> $2,400
            </>
          ) : (
            <>
              <span className="text-gray-500">Average lead-to-appointment:</span> 10+ hours | <span className="text-gray-500">No-show rate:</span> 18%
            </>
          )}
        </div>
      </div>
    </div>
  );
}