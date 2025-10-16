export default function Home() {
    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-1 sm:p-10 bg-gray-900 text-white">
            <main className="flex flex-col gap-12 row-start-2 items-center sm:items-start max-w-2xl w-full">
                <h1 className="text-teal-400 text-4xl font-bold">Buzzer Pattern and Audio Alert Guide</h1>
                <p className="text-gray-400">
                    [cite_start]Comprehensive reference for all audible buzzer patterns in firmware **Version: 1.0.10** [cite: 2][cite_start], for quick system status and error diagnosis[cite: 5].
                </p>

                {/* --- Fatal Error Alerts Section --- */}
                <section className="w-full">
                    <h2 className="text-2xl font-semibold text-red-400 mb-4">A. Fatal Error Alerts</h2>
                    <p className="text-gray-400 mb-4 text-sm">
                        [cite_start]These indicate critical system failures that prevent normal operation[cite: 7]. [cite_start]Immediate attention is required[cite: 8].
                    </p>
                    <ol className="font-mono list-inside list-decimal text-sm/6 text-left space-y-4 bg-gray-800 p-6 rounded-lg shadow-xl">

                        {/* Unknown MAC Address */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-red-300 block mb-1"> Unknown MAC Address</span>
                            <span className="text-sm">
                        <span className="text-yellow-300 font-semibold">Pattern:</span> **Continuous, solid tone.**
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]The device cannot be assigned a valid scale ID and will not proceed, as the firmware does not recognize its unique MAC address[cite: 9].
                            </p>
                        </li>

                        {/* Wi-Fi Connection Failure (Primary) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-red-300 block mb-1"> Wi-Fi Connection Failure (Primary)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by one short beep.** (1000ms ON, 200ms OFF, 400ms ON) [cite: 9]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]Failed to connect to the primary Wi-Fi network after 20 attempts; now attempting the secondary network[cite: 9].
                            </p>
                        </li>

                        {/* Wi-Fi Connection Failure (Secondary) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-red-300 block mb-1"> Wi-Fi Connection Failure (Secondary)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by two short beeps.** (1000ms ON, 200ms OFF, 400ms ON, 200ms OFF, 400ms ON) [cite: 9]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                Failed to connect to both primary and secondary Wi-Fi. [cite_start]Cannot connect to the MQTT broker or the internet[cite: 9].
                            </p>
                        </li>

                        {/* MQTT Connection Failure */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-red-300 block mb-1"> MQTT Connection Failure</span>
                            <span className="text-sm">
                        <span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by three short, rapid beeps. [cite_start]Repeats after a 4-second pause.** (1000ms ON, 200ms OFF, [400ms ON, 400ms OFF] x3) [cite: 9]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]Device is connected to Wi-Fi but cannot establish a connection with the MQTT broker, preventing all operational data transfer[cite: 9].
                            </p>
                        </li>

                        {/* NTP Time Sync Failure */}
                        <li className="tracking-[-.01em]">
                            <span className="font-bold text-red-300 block mb-1"> NTP Time Sync Failure</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep, three short beeps, a pause, and one final short beep.** (1000ms ON, 200ms OFF, [400ms ON, 400ms OFF] x3, 1000ms OFF, 400ms ON) [cite: 9]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                Device cannot synchronize its internal clock with the NTP server, making accurate timestamps impossible. [cite_start]The device will not proceed[cite: 9].
                            </p>
                        </li>

                    </ol>
                </section>

                {/* --- Weight Measurement Alerts Section --- */}
                <section className="w-full">
                    <h2 className="text-2xl font-semibold text-yellow-400 mb-4">B. Weight Measurement Alerts</h2>
                    <p className="text-gray-400 mb-4 text-sm">
                        [cite_start]Real-time audio feedback indicating if the measured weight falls within predefined product limits[cite: 11].
                    </p>
                    <ol className="font-mono list-inside list-decimal text-sm/6 text-left space-y-4 bg-gray-800 p-6 rounded-lg shadow-xl text-pink-200">

                        {/* Good Weight */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-green-300 block mb-1"> Good Weight (Target)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **A single, very short beep.** (200ms ON) [cite: 12]
                    </span>
                            {/* FIX: Replaced "Controlled" with &quot;Controlled&quot; to resolve the ESLint error (react/no-unescaped-entities) */}
                            <p className="text-xs mt-1 text-gray-400">
                                The measured weight is within the &quot;Controlled&quot; range ($controlled\_lower\_limit$ to $controlled\_upper\_limit$). [cite_start]This is the target weight[cite: 12].
                            </p>
                        </li>

                        {/* Underweight (Warning) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-yellow-300 block mb-1"> Underweight (Warning)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by one short beep.** (1000ms ON, 200ms OFF, 200ms ON) [cite: 12]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]The weight is below the controlled minimum but still above the absolute specification minimum[cite: 12].
                            </p>
                        </li>

                        {/* Overweight (Warning) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-yellow-300 block mb-1"> Overweight (Warning)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by two short beeps.** (1000ms ON, 200ms OFF, [200ms ON, 200ms OFF] x2) [cite: 12]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]The weight is above the controlled maximum but still below the absolute specification maximum[cite: 12].
                            </p>
                        </li>

                        {/* Underweight (Critical) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-red-300 block mb-1"> Underweight (Critical)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by three short beeps.** (1000ms ON, 200ms OFF, [200ms ON, 200ms OFF] x3) [cite: 12]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]The weight is below the absolute minimum ($spec\_lower\_limit$)[cite: 12].
                            </p>
                        </li>

                        {/* Overweight (Critical) */}
                        <li className="tracking-[-.01em]">
                            <span className="font-bold text-red-300 block mb-1"> Overweight (Critical)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **One long beep followed by four short beeps.** (1000ms ON, 200ms OFF, [200ms ON, 200ms OFF] x4) [cite: 12]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]The weight is above the absolute maximum ($spec\_upper\_limit$)[cite: 12].
                            </p>
                        </li>

                    </ol>
                </section>

                {/* --- System Status & Notifications Section --- */}
                <section className="w-full">
                    <h2 className="text-2xl font-semibold text-blue-400 mb-4">C. System Status & Notifications</h2>
                    <p className="text-gray-400 mb-4 text-sm">
                        [cite_start]Non-critical alerts related to the normal operation and workflow of the device[cite: 14].
                    </p>
                    <ol className="font-mono list-inside list-decimal text-sm/6 text-left space-y-4 bg-gray-800 p-6 rounded-lg shadow-xl text-pink-200">

                        {/* System Startup Sequence */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-blue-300 block mb-1"> System Startup Sequence</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **Three distinct, quick beeps during initialization.** (100ms ON/OFF x3) [cite: 15]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]Indicates successful progression through startup stages: Wi-Fi initialization, NTP configuration, and MQTT server setup[cite: 15].
                            </p>
                        </li>

                        {/* Measurement Reminder (Initial) */}
                        <li className="tracking-[-.01em] border-b border-gray-700 pb-4">
                            <span className="font-bold text-blue-300 block mb-1"> Measurement Reminder (Initial)</span>
                            <span className="text-sm">
                        [cite_start]<span className="text-yellow-300 font-semibold">Pattern:</span> **A single short beep.** (400ms ON) [cite: 15]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]First notification prompting the user to take a measurement after the configured sample time has elapsed without one[cite: 15].
                            </p>
                        </li>

                        {/* Measurement Reminder (Snooze) */}
                        <li className="tracking-[-.01em]">
                            <span className="font-bold text-blue-300 block mb-1"> Measurement Reminder (Snooze)</span>
                            <span className="text-sm">
                        <span className="text-yellow-300 font-semibold">Pattern:</span> **Two short beeps. [cite_start]Repeats up to 3 times with a 5-second pause.** ([400ms ON, 400ms OFF] x2) [cite: 15]
                    </span>
                            <p className="text-xs mt-1 text-gray-400">
                                [cite_start]Follow-up notification because a weight measurement has still not been taken after the initial reminder[cite: 15].
                            </p>
                        </li>

                    </ol>
                </section>
            </main>

        </div>
    );
}