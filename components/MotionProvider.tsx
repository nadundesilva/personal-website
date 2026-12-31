/*
 * Nadun De Silva - All Rights Reserved
 *
 * This source code and its associated files are the
 * confidential and proprietary information of Nadun De Silva.
 * Unauthorized reproduction, distribution, or disclosure
 * in any form, in whole or in part, is strictly prohibited
 * except as explicitly provided under a separate license
 * agreement with Nadun De Silva.
 *
 * Website: https://nadundesilva.com
 *
 * © 2026 Nadun De Silva. All rights reserved.
 */
"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type React from "react";

interface MotionProviderProps {
    children: React.ReactNode;
}

// Importing motion/react from a Server Component ships the whole library to the
// browser, so these providers need a client component of their own.
const MotionProvider = ({
    children,
}: MotionProviderProps): React.ReactElement => (
    <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
);

export default MotionProvider;
