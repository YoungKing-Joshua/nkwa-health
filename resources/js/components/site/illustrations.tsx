import { useId } from 'react';

/**
 * PLACEHOLDER ILLUSTRATIONS - generated from design/layout/V3Home.dc.html.
 * They are stand-ins so the page looks finished before real photos exist.
 * To swap in a photo, set its path in components/site/images.ts - these
 * are only drawn when no photo is set.
 */

export function ClinicScene({ className }: { className?: string }) {
    // useId keeps the gradient id unique when the scene is drawn more than once.
    const gid = 'scene-' + useId().replace(/:/g, '');

    return (
        <svg
            viewBox="0 0 760 560"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
            className={className}
        >
            <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#F4F9F7" />
                    <stop offset="1" stopColor="#D3E7DF" />
                </linearGradient>
            </defs>
            <rect width="760" height="560" fill={`url(#${gid})`} />
            <rect
                x="40"
                y="30"
                width="150"
                height="300"
                rx="10"
                fill="#fff"
                opacity="0.65"
            />
            <rect
                x="210"
                y="30"
                width="150"
                height="300"
                rx="10"
                fill="#fff"
                opacity="0.5"
            />
            <rect
                x="440"
                y="60"
                width="130"
                height="150"
                rx="8"
                fill="#B9D3CA"
                opacity="0.5"
            />
            <ellipse
                cx="520"
                cy="190"
                rx="22"
                ry="52"
                fill="#4E9C7C"
                transform="rotate(-18 520 190)"
            />
            <ellipse
                cx="552"
                cy="178"
                rx="20"
                ry="56"
                fill="#3E8A6C"
                transform="rotate(12 552 178)"
            />
            <ellipse
                cx="490"
                cy="200"
                rx="18"
                ry="46"
                fill="#5FAE8D"
                transform="rotate(-38 490 200)"
            />
            <rect
                x="505"
                y="236"
                width="34"
                height="46"
                rx="6"
                fill="#E9EEEC"
            />
            <rect x="0" y="470" width="760" height="90" fill="#E7EEEB" />
            <path
                d="M520 560V474C520 432 574 416 640 412c66 4 120 20 120 62v86z"
                fill="#D9953A"
            />
            <path
                d="M560 560V480M600 560V470M680 560V470M720 560V480"
                stroke="#B5472A"
                strokeWidth="6"
                opacity="0.7"
            />
            <path d="M612 362h56v50q-28 22-56 0z" fill="#6B4029" />
            <ellipse cx="640" cy="322" rx="58" ry="70" fill="#6B4029" />
            <path
                d="M580 312C574 234 608 216 646 216s74 20 68 96c-10-30-38-46-68-46s-54 16-66 46z"
                fill="#C98B2B"
            />
            <ellipse cx="652" cy="206" rx="42" ry="30" fill="#C98B2B" />
            <path
                d="M584 222C588 200 596 188 610 178"
                stroke="#B5472A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M606 222C610 200 618 188 632 178"
                stroke="#1E7F6A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M628 222C632 200 640 188 654 178"
                stroke="#B5472A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M650 222C654 200 662 188 676 178"
                stroke="#1E7F6A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M672 222C676 200 684 188 698 178"
                stroke="#B5472A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M694 222C698 200 706 188 720 178"
                stroke="#1E7F6A"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <circle cx="624" cy="326" r="5" fill="#241812" />
            <circle cx="662" cy="326" r="5" fill="#241812" />
            <path
                d="M622 354q20 18 40 0q-20 5-40 0z"
                fill="#fff"
                stroke="#4A241A"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <circle
                cx="584"
                cy="348"
                r="9"
                fill="none"
                stroke="#E2B24D"
                strokeWidth="4"
            />
            <path
                d="M268 190C252 260 246 320 258 392"
                fill="none"
                stroke="#1A1310"
                strokeWidth="15"
                strokeLinecap="round"
            />
            <path
                d="M268 190C252 260 246 320 258 392"
                fill="none"
                stroke="#4A3629"
                strokeWidth="3"
                strokeDasharray="2 9"
                strokeLinecap="round"
            />
            <path
                d="M282 190C270 260 270 320 284 392"
                fill="none"
                stroke="#1A1310"
                strokeWidth="15"
                strokeLinecap="round"
            />
            <path
                d="M282 190C270 260 270 320 284 392"
                fill="none"
                stroke="#4A3629"
                strokeWidth="3"
                strokeDasharray="2 9"
                strokeLinecap="round"
            />
            <path
                d="M392 190C408 260 414 320 402 392"
                fill="none"
                stroke="#1A1310"
                strokeWidth="15"
                strokeLinecap="round"
            />
            <path
                d="M392 190C408 260 414 320 402 392"
                fill="none"
                stroke="#4A3629"
                strokeWidth="3"
                strokeDasharray="2 9"
                strokeLinecap="round"
            />
            <path
                d="M378 190C390 260 390 320 376 392"
                fill="none"
                stroke="#1A1310"
                strokeWidth="15"
                strokeLinecap="round"
            />
            <path
                d="M378 190C390 260 390 320 376 392"
                fill="none"
                stroke="#4A3629"
                strokeWidth="3"
                strokeDasharray="2 9"
                strokeLinecap="round"
            />
            <path
                d="M110 560V432C110 384 160 352 214 340h232c54 12 104 44 104 92v128z"
                fill="#fff"
                stroke="#D3DDD9"
                strokeWidth="3"
            />
            <path d="M292 340L330 426 368 340z" fill="#2F8FD0" />
            <path
                d="M214 340l78 0 40 92-30 40-88-72z"
                fill="#F4F7F6"
                stroke="#D3DDD9"
                strokeWidth="3"
            />
            <path
                d="M446 340l-78 0-40 92 30 40 88-72z"
                fill="#F4F7F6"
                stroke="#D3DDD9"
                strokeWidth="3"
            />
            <path d="M300 290h60v54q-30 28-60 0z" fill="#7A4A31" />
            <ellipse cx="330" cy="226" rx="66" ry="78" fill="#7A4A31" />
            <path
                d="M262 222C254 150 294 128 330 128s76 22 68 94c-14-40-36-58-68-58s-54 18-68 58z"
                fill="#1A1310"
            />
            <circle
                cx="302"
                cy="234"
                r="23"
                fill="none"
                stroke="#1A1310"
                strokeWidth="4"
            />
            <circle
                cx="358"
                cy="234"
                r="23"
                fill="none"
                stroke="#1A1310"
                strokeWidth="4"
            />
            <path d="M325 232h10" stroke="#1A1310" strokeWidth="4" />
            <circle cx="302" cy="236" r="5" fill="#241812" />
            <circle cx="358" cy="236" r="5" fill="#241812" />
            <path
                d="M298 270q32 26 64 0q-32 8-64 0z"
                fill="#fff"
                stroke="#4A241A"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <circle cx="266" cy="262" r="6" fill="#E2B24D" />
            <circle cx="394" cy="262" r="6" fill="#E2B24D" />
            <path
                d="M270 346C240 424 264 486 322 496c48 8 78-26 74-58"
                fill="none"
                stroke="#2B2F33"
                strokeWidth="7"
                strokeLinecap="round"
            />
            <circle
                cx="396"
                cy="440"
                r="15"
                fill="#C9D3D6"
                stroke="#2B2F33"
                strokeWidth="4"
            />
        </svg>
    );
}

export function DoctorPortrait({
    variant,
    className,
}: {
    variant: 0 | 1 | 2;
    className?: string;
}) {
    const portraits = [
        <>
            <circle cx="190" cy="132" r="34" fill="#1B1411" />
            <path
                d="M20 520V432C20 384 72 352 132 336h116c60 16 112 48 112 96v88z"
                fill="#2F8FD0"
            />
            <path d="M163 286h54v60q-27 30-54 0z" fill="#8A5A3C" />
            <path d="M150 336l40 76 40-76z" fill="#8A5A3C" />
            <path d="M132 336l58 76-26 18-72-60z" fill="rgba(0,0,0,0.10)" />
            <ellipse cx="190" cy="226" rx="62" ry="74" fill="#8A5A3C" />
            <path
                d="M126 224C120 150 158 138 190 138s70 12 64 86c-14-34-34-50-64-50s-50 16-64 50z"
                fill="#1B1411"
            />
            <circle
                cx="160"
                cy="228"
                r="22"
                fill="none"
                stroke="#1B1411"
                strokeWidth="4"
            />
            <circle
                cx="220"
                cy="228"
                r="22"
                fill="none"
                stroke="#1B1411"
                strokeWidth="4"
            />
            <path d="M182 226h16" stroke="#1B1411" strokeWidth="4" />
            <circle cx="160" cy="230" r="5" fill="#2A1A14" />
            <circle cx="220" cy="230" r="5" fill="#2A1A14" />
            <path
                d="M166 262q24 22 48 0q-24 6-48 0z"
                fill="#fff"
                stroke="#5A2E22"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <path
                d="M142 336C116 410 128 462 176 478c42 14 66-8 66-40"
                fill="none"
                stroke="#2B2F33"
                strokeWidth="7"
                strokeLinecap="round"
            />
            <circle
                cx="242"
                cy="436"
                r="15"
                fill="#C9D3D6"
                stroke="#2B2F33"
                strokeWidth="4"
            />
        </>,
        <>
            <path
                d="M20 520V432C20 384 72 352 132 336h116c60 16 112 48 112 96v88z"
                fill="#19A7A0"
            />
            <path d="M163 286h54v60q-27 30-54 0z" fill="#6E4630" />
            <path d="M150 336l40 76 40-76z" fill="#6E4630" />
            <path d="M132 336l58 76-26 18-72-60z" fill="rgba(0,0,0,0.10)" />
            <ellipse cx="190" cy="226" rx="62" ry="74" fill="#6E4630" />
            <path
                d="M126 224C120 150 158 138 190 138s70 12 64 86c-14-34-34-50-64-50s-50 16-64 50z"
                fill="#14100D"
            />
            <circle cx="160" cy="230" r="5" fill="#2A1A14" />
            <circle cx="220" cy="230" r="5" fill="#2A1A14" />
            <path
                d="M166 262q24 22 48 0q-24 6-48 0z"
                fill="#fff"
                stroke="#5A2E22"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <path
                d="M142 336C116 410 128 462 176 478c42 14 66-8 66-40"
                fill="none"
                stroke="#2B2F33"
                strokeWidth="7"
                strokeLinecap="round"
            />
            <circle
                cx="242"
                cy="436"
                r="15"
                fill="#C9D3D6"
                stroke="#2B2F33"
                strokeWidth="4"
            />
        </>,
        <>
            <circle cx="190" cy="132" r="34" fill="#1B1411" />
            <path
                d="M20 520V432C20 384 72 352 132 336h116c60 16 112 48 112 96v88z"
                fill="#4FAE8D"
            />
            <path d="M163 286h54v60q-27 30-54 0z" fill="#A8714B" />
            <path d="M150 336l40 76 40-76z" fill="#A8714B" />
            <path d="M132 336l58 76-26 18-72-60z" fill="rgba(0,0,0,0.10)" />
            <ellipse cx="190" cy="226" rx="62" ry="74" fill="#A8714B" />
            <path
                d="M126 224C120 150 158 138 190 138s70 12 64 86c-14-34-34-50-64-50s-50 16-64 50z"
                fill="#1B1411"
            />
            <circle cx="160" cy="230" r="5" fill="#2A1A14" />
            <circle cx="220" cy="230" r="5" fill="#2A1A14" />
            <path
                d="M166 262q24 22 48 0q-24 6-48 0z"
                fill="#fff"
                stroke="#5A2E22"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <path
                d="M142 336C116 410 128 462 176 478c42 14 66-8 66-40"
                fill="none"
                stroke="#2B2F33"
                strokeWidth="7"
                strokeLinecap="round"
            />
            <circle
                cx="242"
                cy="436"
                r="15"
                fill="#C9D3D6"
                stroke="#2B2F33"
                strokeWidth="4"
            />
        </>,
    ];

    return (
        <svg
            viewBox="0 90 380 400"
            aria-hidden="true"
            preserveAspectRatio="xMidYMax meet"
            className={className}
        >
            {portraits[variant]}
        </svg>
    );
}
