import { useState } from 'react'
import { Bell, Palette, ShieldCheck, UserRound } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

export function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [preferences, setPreferences] = useState({
    emailAlerts: true,
    weeklyDigest: true,
    darkMode: false,
    autoSave: true,
  })

  const toggle = (key: keyof typeof preferences) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Account settings</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Demo sample data for prototype review only. Manage program preferences, notifications, and account display settings for the operational dashboard.
          </p>
        </div>

        <section className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <UserRound className="h-4 w-4 text-slate-700" />
                <CardTitle>Profile</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                <input defaultValue="Aditi Sharma" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <input defaultValue="aditi.sharma@skilltrack.ai" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Role</label>
                <input defaultValue="Program Analyst" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-slate-700" />
                <CardTitle>Notifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Email alerts', value: 'emailAlerts' },
                { label: 'Weekly digest', value: 'weeklyDigest' },
                { label: 'Auto-save preferences', value: 'autoSave' },
              ].map((item) => (
                <div key={item.value} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="text-sm font-medium text-slate-700">{item.label}</span>
                  <button
                    type="button"
                    onClick={() => toggle(item.value as keyof typeof preferences)}
                    className={`relative h-6 w-11 rounded-full transition ${preferences[item.value as keyof typeof preferences] ? 'bg-slate-900' : 'bg-slate-300'}`}
                    aria-label={item.label}
                  >
                    <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${preferences[item.value as keyof typeof preferences] ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-slate-700" />
                <CardTitle>Appearance</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div>
                  <p className="text-sm font-medium text-slate-700">Dark mode</p>
                  <p className="text-xs text-slate-500">Switch dashboard theme</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle('darkMode')}
                  className={`relative h-6 w-11 rounded-full transition ${preferences.darkMode ? 'bg-slate-900' : 'bg-slate-300'}`}
                  aria-label="Toggle dark mode"
                >
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${preferences.darkMode ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                Theme preview: default navy and white interface remains active for the existing SkillTrack AI design.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-slate-700" />
                <CardTitle>Security & privacy</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                Access is scoped to dashboard review and analytics management for demo usage only.
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                Session protection and MFA guidance remain aligned to the current application prototype.
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm font-medium text-slate-700">{saved ? 'Changes saved successfully.' : 'Unsaved edits pending.'}</p>
          </div>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </main>
    </div>
  )
}
