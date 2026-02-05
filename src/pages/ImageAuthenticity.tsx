import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Upload,
    Image as ImageIcon,
    Scan,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    Maximize2,
    Fingerprint,
    Activity,
    Zap,
    Layers,
    Search,
    FileSearch
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
    PieChart,
    Pie
} from 'recharts';
import { toast } from 'sonner';

const ImageAuthenticity = () => {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [status, setStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Mock Data for Charts
    const consistencyData = Array.from({ length: 20 }, (_, i) => ({
        name: i,
        score: 85 + Math.random() * 10 - 5,
        noise: 90 + Math.random() * 8 - 4
    }));

    const artifactData = [
        { name: 'Metadata', score: 95 },
        { name: 'Compression', score: 60 },
        { name: 'Edges', score: 45 },
        { name: 'Lighting', score: 80 },
        { name: 'Shadows', score: 75 }
    ];

    const pieData = [
        { name: 'AI Probability', value: 78, color: '#ef4444' },
        { name: 'Human Probability', value: 22, color: '#22c55e' }
    ];

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFile = (file: File) => {
        if (!file.type.startsWith('image/')) {
            toast.error('Please upload a valid image file (PNG, JPG, JPEG)');
            return;
        }
        setFile(file);
        setImageUrl(URL.createObjectURL(file));
        setStatus('idle');
    };

    const startAnalysis = () => {
        if (!file) return;
        setStatus('analyzing');
        setProgress(0);

        // Simulate holistic analysis progress
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setStatus('complete');
                    return 100;
                }
                return prev + 2;
            });
        }, 50);
    };

    return (
        <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-24">
            <div className="container mx-auto max-w-6xl">

                {/* Header Section */}
                <div className="text-center mb-12 animate-fade-in">
                    <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">
                        BETA FEATURE
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        AI Image <span className="text-gradient-primary">Authenticity Analysis</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Advanced forensic analysis to detect AI-generated artifacts, deepfake manipulation, and heavy editing patterns.
                    </p>
                </div>

                {/* Upload Section */}
                <div className={`
                relative border-2 border-dashed rounded-2xl p-12 mb-12 transition-all duration-300 text-center
                ${isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}
                ${status === 'analyzing' ? 'pointer-events-none opacity-50' : ''}
            `}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />

                    {imageUrl ? (
                        <div className="flex flex-col items-center">
                            <div className="relative w-full max-w-md aspect-video mb-6 rounded-lg overflow-hidden glass-card shadow-2xl">
                                <img src={imageUrl} alt="Analysis Target" className="w-full h-full object-contain" />
                                {status === 'analyzing' && (
                                    <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex flex-col items-center justify-center">
                                        <Scan className="w-16 h-16 text-primary animate-pulse mb-4" />
                                        <p className="font-semibold text-lg animate-pulse">Scanning Pixel Patterns...</p>
                                    </div>
                                )}
                            </div>
                            {status === 'idle' && (
                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={() => { setFile(null); setImageUrl(null) }}>
                                        Remove
                                    </Button>
                                    <Button onClick={startAnalysis} size="lg" className="gradient-primary hover-glow">
                                        <Search className="mr-2 w-4 h-4" /> Analyze Authenticity
                                    </Button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center pointer-events-none">
                            <div className="p-6 rounded-full bg-primary/10 mb-6">
                                <Upload className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Drag & Drop your image here</h3>
                            <p className="text-muted-foreground mb-6">Supports PNG, JPG, JPEG up to 20MB</p>
                            <Button
                                variant="secondary"
                                className="pointer-events-auto"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                Browse Files
                            </Button>
                        </div>
                    )}
                </div>

                {/* Analysis Loading State */}
                {status === 'analyzing' && (
                    <div className="max-w-2xl mx-auto mb-16 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex justify-between text-sm font-medium">
                            <span>Running forensic & AI-based image analysis...</span>
                            <span>{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                        <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground text-center pt-2">
                            <span className={`transition-colors ${progress > 30 ? 'text-primary' : ''}`}>Checking Metadata...</span>
                            <span className={`transition-colors ${progress > 60 ? 'text-primary' : ''}`}>Analyzing Noise Patterns...</span>
                            <span className={`transition-colors ${progress > 90 ? 'text-primary' : ''}`}>Verifying GAN Artifacts...</span>
                        </div>
                    </div>
                )}

                {/* Results Dashboard */}
                {status === 'complete' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">

                        {/* Section 1: Final Verdict */}
                        <Card className="glass-card hover-lift overflow-hidden border-orange-500/30 shadow-orange-500/10 shadow-2xl">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500" />
                            <CardContent className="p-8 md:p-12">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                                    <div className="text-center md:text-left">
                                        <div className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-2">Final Verdict</div>
                                        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 mb-4">
                                            LIKELY AI-GENERATED
                                        </h2>
                                        <p className="text-lg text-muted-foreground flex items-center justify-center md:justify-start gap-2">
                                            <AlertTriangle className="w-5 h-5 text-orange-500" />
                                            Confidence: <span className="text-foreground font-bold">78%</span>
                                        </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <div className="relative w-40 h-40 flex items-center justify-center">
                                            <div className="absolute inset-0 rounded-full border-4 border-muted opacity-20" />
                                            <div className="absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent animate-spin duration-[3s]" />
                                            <div className="text-center">
                                                <span className="text-4xl font-bold">78</span>
                                                <span className="text-sm block text-muted-foreground">%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Section 2 & 3: Graphs */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <Card className="glass-card hover-lift">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Activity className="w-5 h-5 text-primary" />
                                        Authenticity Signals
                                    </CardTitle>
                                    <CardDescription>Pixel consistency and noise pattern variation</CardDescription>
                                </CardHeader>
                                <CardContent className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={consistencyData}>
                                            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                                            <XAxis dataKey="name" hide />
                                            <YAxis domain={[80, 100]} hide />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }}
                                                itemStyle={{ color: '#fff' }}
                                            />
                                            <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} dot={false} />
                                            <Line type="monotone" dataKey="noise" stroke="#82ca9d" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>

                            <Card className="glass-card hover-lift">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Fingerprint className="w-5 h-5 text-primary" />
                                        Forensic Breakdown
                                    </CardTitle>
                                    <CardDescription>Detailed component analysis</CardDescription>
                                </CardHeader>
                                <CardContent className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={artifactData} layout="vertical">
                                            <CartesianGrid strokeDasharray="3 3" opacity={0.1} horizontal={false} />
                                            <XAxis type="number" domain={[0, 100]} hide />
                                            <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#888', fontSize: 12 }} />
                                            <Tooltip
                                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }}
                                            />
                                            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                                                {artifactData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#22c55e' : entry.score > 50 ? '#f59e0b' : '#ef4444'} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Section 4: Forensics Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Exif Metadata', value: 'Missing', icon: FileSearch, color: 'text-red-500' },
                                { label: 'Lighting Consistency', value: 'Irregular', icon: Zap, color: 'text-yellow-500' },
                                { label: 'GAN Artifacts', value: 'High', icon: Layers, color: 'text-red-500' },
                                { label: 'Compression', value: 'Normal', icon: Maximize2, color: 'text-green-500' },
                            ].map((item, i) => (
                                <Card key={i} className="glass-card p-4 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
                                    <item.icon className={`w-8 h-8 ${item.color} mb-3`} />
                                    <div className="text-sm text-muted-foreground">{item.label}</div>
                                    <div className="text-lg font-bold">{item.value}</div>
                                </Card>
                            ))}
                        </div>

                        {/* Section 6: Detailed Explanation */}
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>AI Analysis Summary</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="leading-relaxed text-muted-foreground">
                                    The uploaded image demonstrates significant inconsistencies in high-frequency noise distribution, a common hallmark of GAN-based generation methods.
                                    Furthermore, the complete absence of Exif metadata combined with irregular shadow alignments suggests the image was synthetically created rather than captured by a physical camera sensor.
                                    While the compression levels appear normal, the textural repetition in background elements strongly indicates AI manipulation.
                                </p>
                            </CardContent>
                        </Card>

                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageAuthenticity;
