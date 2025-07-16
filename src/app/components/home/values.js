import Community from '../../../assets/illustrations/community.svg';
import Collaboration from '../../../assets/illustrations/collab.svg';
import Innovation from '../../../assets/illustrations/innovation.svg';
import Image from 'next/image';

export function Values() {
    return (
        <>
            <section className="py-8">
                <div className="container max-w-screen-xl mx-auto space-y-5">
                    <h2 className="text-2xl font-medium uppercase font-oswald text-primary">Core Values</h2>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="p-6 bg-white border border-gray-300 rounded-lg">
                            <h3 className="mb-4 text-xl font-semibold">Community</h3>
                            <Image src={Community} alt="Community" width={200} height={200} className="w-auto h-64 py-5" />
                            <p className="text-sm text-left text-gray-600">
                                We believe in fostering a strong and inclusive community of B.Sc. CSIT students. Together, we create a supportive environment where every member feels welcomed, valued, and encouraged to thrive.
                            </p>
                        </div>
                        <div className="p-6 bg-white border border-gray-300 rounded-lg">
                            <h3 className="mb-4 text-xl font-semibold">Collaboration</h3>
                            <Image src={Collaboration} alt="Community" width={200} height={200} className="w-auto h-64 py-5" />
                            <p className="text-sm text-left text-gray-600">
                                Collaboration lies at the heart of our association. We encourage teamwork, cooperation, and knowledge-sharing among members, recognizing that together, we can achieve more.
                            </p>
                        </div>
                        <div className="p-6 bg-white border border-gray-300 rounded-lg">
                            <h3 className="mb-4 text-xl font-semibold">Innovation</h3>
                            <Image src={Innovation} alt="Community" width={200} height={200} className="w-auto h-64 py-5" />
                            <p className="text-sm text-left text-gray-600">
                                We embrace innovation and creativity as drivers of progress. Through coding competitions, hackathons, and projects, we encourage members to explore new ideas and push the boundaries of technology.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}