import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navbar } from '@/components/Navbar';
import { User, Tractor } from 'lucide-react';
import Antigravity from '@/components/Antigravity';
import logoImg from '@/assets/logo.png';
import { toast } from 'sonner';

const Register = () => {
    const { register } = useAuth();
    const [role, setRole] = useState<'customer' | 'farmer'>('customer');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !email || !password || !confirmPassword) {
            toast.error('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);
        try {
            await register(name, email, password, role);
        } catch (error) {
            // Error handled in AuthContext
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="relative flex flex-1 items-center justify-center px-4 py-12">
                {/* Antigravity particle background */}
                <div className="absolute inset-0 z-0">
                    <Antigravity
                        count={300}
                        magnetRadius={13}
                        ringRadius={5}
                        waveSpeed={0.4}
                        waveAmplitude={1}
                        particleSize={0.8}
                        lerpSpeed={0.05}
                        color="#29ff54"
                        autoAnimate
                        particleVariance={1}
                        rotationSpeed={0}
                        depthFactor={1}
                        pulseSpeed={3}
                        particleShape="capsule"
                        fieldStrength={10}
                    />
                </div>

                {/* Register card */}
                <Card className="relative z-10 w-full max-w-md border-white/20 bg-white/90 shadow-2xl backdrop-blur-lg">
                    <CardHeader className="space-y-1 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary overflow-hidden">
                            <img src={logoImg} alt="Fresh To Home" className="h-full w-full object-cover" />
                        </div>
                        <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
                        <CardDescription>Join Fresh To Home today</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs value={role} onValueChange={(v) => setRole(v as 'customer' | 'farmer')} className="mb-6">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="customer" className="space-x-2">
                                    <User className="h-4 w-4" />
                                    <span>Customer</span>
                                </TabsTrigger>
                                <TabsTrigger value="farmer" className="space-x-2">
                                    <Tractor className="h-4 w-4" />
                                    <span>Farmer</span>
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? 'Creating account...' : 'Sign Up'}
                            </Button>
                        </form>

                        <div className="mt-6 text-center text-sm">
                            Already have an account?{' '}
                            <Link to="/login" className="font-semibold text-primary hover:underline">
                                Sign In
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Register;
