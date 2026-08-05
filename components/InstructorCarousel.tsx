"use client"

import { BadgeCheck, BriefcaseBusiness, Sparkles } from "lucide-react"

import type { Instructor } from "@/data/types"
import SpotlightCarousel from "./SpotlightCarousel"
import ProfileCard from "./ProfileCard"

type InstructorCarouselProps = {
  instructors: readonly Instructor[]
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 16)
}

export default function InstructorCarousel({ instructors }: InstructorCarouselProps) {
  if (instructors.length === 0) {
    return <div className="empty-state">No instructors are currently available.</div>
  }

  return (
    <SpotlightCarousel
      labels={instructors.map((instructor) => instructor.name)}
      ariaLabel="Technology instructors"
      variant="instructor"
    >
      {instructors.map((instructor) => (
        <div key={instructor.id} className="instructor-profilecard-wrapper">
          <ProfileCard
            avatarUrl={instructor.image || ""}
            name={instructor.name}
            title={instructor.role}
            handle={slugify(instructor.name)}
            status={instructor.active ? "Active mentor" : "Inactive"}
            contactText="View Profile"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
          />
          <div className="instructor-profilecard-details">
            <div className="instructor-experience">
              <BriefcaseBusiness aria-hidden="true" /> {instructor.experience} professional experience
            </div>
            <p className="instructor-bio">{instructor.biography}</p>
            <div className="instructor-expertise-heading">
              <Sparkles aria-hidden="true" /> Core expertise
            </div>
            <div className="skill-list" aria-label="Specializations">
              {instructor.specializations.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="instructor-spotlight-footer">
              <span>Industry practice</span>
              <span>Direct feedback</span>
              <span>Project reviews</span>
            </div>
          </div>
        </div>
      ))}
    </SpotlightCarousel>
  )
}
