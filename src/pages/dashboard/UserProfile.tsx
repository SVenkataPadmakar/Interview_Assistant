import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Briefcase, Edit2, Save, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "+1 (555) 000-0000",
    location: "San Francisco, CA",
    company: "Tech Company Inc.",
    position: "Software Developer",
    bio: "Passionate about building scalable and efficient software solutions.",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <User className="h-8 w-8 text-primary" />
            Profile
          </h1>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            className={`gap-2 ${isEditing ? "bg-success" : "bg-gradient-primary"}`}
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4" /> Save Changes
              </>
            ) : (
              <>
                <Edit2 className="h-4 w-4" /> Edit Profile
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Profile Header */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="p-8 glass border-border/50">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <User className="h-10 w-10 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">
                {profileData.firstName} {profileData.lastName}
              </h2>
              <p className="text-muted-foreground">{profileData.position} at {profileData.company}</p>
              <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Mail className="h-4 w-4" /> {profileData.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {profileData.location}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Personal Information */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="p-6 glass border-border/50 space-y-6">
          <h3 className="text-lg font-semibold">Personal Information</h3>
          {isEditing ? (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label>First Name</Label>
                <Input
                  value={profileData.firstName}
                  onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input
                  value={profileData.lastName}
                  onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Location</Label>
                <Input
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Company</Label>
                <Input
                  value={profileData.company}
                  onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                  className="mt-2"
                />
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">First Name</p>
                <p className="font-medium mt-1">{profileData.firstName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Name</p>
                <p className="font-medium mt-1">{profileData.lastName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium mt-1">{profileData.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium mt-1">{profileData.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium mt-1">{profileData.location}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Company</p>
                <p className="font-medium mt-1">{profileData.company}</p>
              </div>
            </div>
          )}
        </Card>
      </motion.div>

      {/* Bio */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-6 glass border-border/50 space-y-4">
          <h3 className="text-lg font-semibold">Bio</h3>
          {isEditing ? (
            <textarea
              value={profileData.bio}
              onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
              className="w-full p-3 bg-secondary rounded-lg border border-border/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
            />
          ) : (
            <p className="text-muted-foreground">{profileData.bio}</p>
          )}
        </Card>
      </motion.div>

      {/* Account Settings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="p-6 glass border-border/50">
          <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3">
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              Privacy Settings
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              Notification Preferences
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="p-6 glass border-border/50 border-destructive/20">
          <h3 className="text-lg font-semibold mb-4 text-destructive">Danger Zone</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 text-destructive hover:text-destructive">
              Delete Account
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
