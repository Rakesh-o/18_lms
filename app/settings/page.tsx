import SettingsSection from "../components/SettingsSection";
import SettingsRow from "../components/SettingsRow";
import ToggleSwitch from "../components/ToggleSwitch";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-60">
        <Topbar />
        <div className="min-h-screen  px-6 py-8">
          {/* Header */}
          {/* <header className="mb-8">
        <div className="flex justify-between w-full">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Government of Arunachal Pradesh
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Department of Land Management
            </p>
          </div>
          <div className="text-gray-800 font-medium self-start">
            Admin UserAU
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mt-6">Settings</h2>
        <hr className="mt-2 border-gray-300" />
      </header> */}

          <h1 className="text-2xl font-semibold">Settings</h1>
          {/* Sections */}
          <div className="max-w-5xl mx-auto space-y-8 mt-6">
            {/* Account Settings */}
            <SettingsSection title="Account Settings">
              <SettingsRow label="Admin Email" value="admin@domain.com" />
              <SettingsRow label="Username" value="UserAU" />
              <SettingsRow label="Password" value="••••••••" />
            </SettingsSection>

            {/* Lease Settings */}
            <SettingsSection title="Lease Settings">
              <SettingsRow
                label="Payment Reminder"
                description="Send reminders for upcoming lease payments"
                action={<ToggleSwitch defaultChecked />}
              />
              <SettingsRow
                label="Penalty Guidelines"
                description="Configure data with fees and advance rules"
              />
              <SettingsRow
                label="Default Terms"
                description="Default terms and conditions for new leases"
              />
            </SettingsSection>

            {/* Security Settings */}
            <SettingsSection title="Security Settings">
              <SettingsRow
                label="Two-Factor Authentication"
                description="Enhance security with two-factor authentication"
                action={<ToggleSwitch />}
              />
              <SettingsRow label="Session Timeout" value="30 minutes" />
            </SettingsSection>
          </div>
        </div>
      </div>
    </div>
  );
}
