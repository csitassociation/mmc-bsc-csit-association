import Link from "next/link";

export default function Membership() {
    return (
        <section className="py-8">
            <div className="container max-w-screen-xl mx-auto space-y-5">
                <h2 className="text-2xl font-medium uppercase font-oswald text-primary">Membership</h2>
                <p className="text-base text-justify text-black">
                    You can be the part of the MMC - BSc. CSIT Association by becoming a member. We offer two types of memberships: General and Executive. All students of B.Sc. CSIT at Mechi Multiple Campus are automatically the General Members according to MMC - BSc. CSIT Association Legislation Article IV Section 2. Executive members are elected during the Annual General Meeting and hold leadership positions in the association.
                </p>
                <p className="text-base font-bold text-justify text-primary">
                    General Membership
                </p>
                <p className="italic">
                    <b>Eligibility</b>: Being a student of B.Sc. CSIT at MMC.
                </p>
                <ul className="text-base text-black list-disc list-inside">
                    <li>General members automatically receive access to various association activities, workshops, resources, and networking opportunities.</li>
                    <li>General members can participate in coding competitions, hackathons, and projects organized by the association.</li>
                    <li>Stay updated with the latest industry trends, advancements, and opportunities in computer science and information technology.</li>
                </ul>
                <p className="text-base font-bold text-justify text-primary">
                    Executive Membership
                </p>
                <p className="italic">
                    <b>Eligibility</b>: Application during the Annual General Meeting (AGM).
                </p>
                <ul className="text-base text-black list-disc list-inside">
                    <li>Opportunity to hold leadership positions, actively contribute to decision-making, and shape the association's initiatives.</li>
                    <li>Executive members participate in planning and organizing events, workshops, and other association activities.</li>
                    <li>Gain valuable leadership skills, networking opportunities with industry professionals, and the chance to make a significant impact on the association and its members.</li>
                </ul>
                <p className="text-base text-justify text-black">
                    By becoming a member, you will be part of a supportive and collaborative community that empowers you to reach your full potential. Don't miss out on the valuable opportunities and connections that await you as a member of the MMC - BSc. CSIT Association.
                </p>
                <p className="text-base text-justify text-black">
                    Join us and take the next step towards a successful and fulfilling career in computer science and information technology.
                </p>

            </div>
        </section>
    );
}
