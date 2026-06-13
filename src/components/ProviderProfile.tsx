import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Briefcase, Award, Save, Camera, Loader2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '@/src/lib/utils';

export default function ProviderProfile() {
  const { user } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  
  const [profile, setProfile] = useState({
    name: user?.name || 'Ramesh Kumar',
    email: 'ramesh.k@rural.net',
    phone: '+91 98765 43210',
    village: user?.village || 'Pipla',
    experience: '8 Years',
    bio: 'Dedicated agricultural service provider specializing in precision plowing and harvesting. Committed to helping our village community grow with modern equipment.',
    specialization: 'Large Scale Harvesting'
  });

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
        const imageUrl = URL.createObjectURL(file);
        setProfileImage(imageUrl);
        setIsUploading(false);
      }, 1500);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
              />
              <div className="w-24 h-24 bg-beige rounded-3xl overflow-hidden flex items-center justify-center border-4 border-white shadow-lg relative">
                {isUploading ? (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                    <Loader2 className="animate-spin text-primary-green" size={24} />
                  </div>
                ) : null}
                
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : user?.name ? (
                   <span className="text-3xl font-black text-dark-green">{user.name[0]}</span>
                ) : (
                  <User size={40} className="text-dark-green/20" />
                )}
              </div>
              <button 
                onClick={handleImageClick}
                disabled={isUploading}
                className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-green text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50 disabled:scale-100"
              >
                <Camera size={14} />
              </button>
            </div>
            <div>
              <h3 className="text-3xl font-display font-black text-dark-green tracking-tight">{profile.name}</h3>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Verified Provider Since 2018</p>
            </div>
          </div>

          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={cn(
              "flex items-center gap-2 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl",
              isEditing 
                ? "bg-dark-green text-white hover:bg-black" 
                : "bg-primary-green text-white hover:bg-dark-green shadow-primary-green/20"
            )}
          >
            {isEditing ? <><Save size={16} /> Save Profile</> : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {[
                { label: 'Full Name', value: profile.name, icon: User, key: 'name' },
                { label: 'Village', value: profile.village, icon: MapPin, key: 'village' },
                { label: 'Phone Number', value: profile.phone, icon: Phone, key: 'phone' },
                { label: 'Email Address', value: profile.email, icon: Mail, key: 'email' },
              ].map((field) => (
                <div key={field.label} className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                    <field.icon size={12} /> {field.label}
                  </label>
                  {isEditing ? (
                    <input 
                      type="text"
                      className="w-full px-6 py-4 bg-beige/50 rounded-2xl border border-black/5 focus:border-primary-green outline-none transition-all font-bold text-dark-green"
                      value={field.value}
                      onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                    />
                  ) : (
                    <div className="w-full px-6 py-4 bg-beige/30 rounded-2xl border border-transparent font-bold text-dark-green">
                      {field.value}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Briefcase size={12} /> Experience & Bio
                </label>
                {isEditing ? (
                  <textarea 
                    rows={4}
                    className="w-full px-6 py-4 bg-beige/50 rounded-2xl border border-black/5 focus:border-primary-green outline-none transition-all font-bold text-dark-green resize-none"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  />
                ) : (
                  <p className="w-full px-6 py-4 bg-beige/30 rounded-2xl border border-transparent font-medium text-gray-600 leading-relaxed">
                    {profile.bio}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                  <Award className="text-primary-green mb-3" size={24} />
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Experience</p>
                  <p className="text-xl font-black text-dark-green">{profile.experience}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                  <Briefcase className="text-primary-green mb-3" size={24} />
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Specialty</p>
                  <p className="text-xs font-black text-dark-green uppercase">{profile.specialization}</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-green p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-[10px] font-black text-primary-green uppercase tracking-[0.2em] mb-4">Verification Level</p>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-primary-green" />
                        </div>
                        <span className="text-xs font-black">92%</span>
                    </div>
                    <p className="text-[10px] font-medium opacity-50 uppercase tracking-wider">Complete ID verification to reach 100% and get priority listing.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
