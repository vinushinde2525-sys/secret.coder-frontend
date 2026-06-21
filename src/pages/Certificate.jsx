import { useParams, Link } from 'react-router-dom'
import { COURSES } from '../data/courses'
import CertificateComponent from '../components/gamification/CertificateComponent'
import PageHeader from '../components/common/PageHeader'
import { useAppStore } from '../store/useAppStore'

export default function Certificate() {
  const { courseId } = useParams()
  const course = COURSES.find(c => c.id === parseInt(courseId))
  const { isCourseComplete } = useAppStore()

  if (!course) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center">
      <div className="text-4xl">😕</div>
      <h2 className="font-semibold text-slate-800 dark:text-slate-200">Course not found</h2>
      <Link to="/courses" className="btn btn-primary btn-sm">Browse Courses</Link>
    </div>
  )

  return (
    <>
      <PageHeader
        title="Certificate of Completion"
        breadcrumbs={[{ to: '/dashboard', label: 'Dashboard' }, { label: 'Certificate' }]}
      />
      <div className="page-container py-8 pb-16">
        <div className="max-w-2xl mx-auto">
          <CertificateComponent course={course} />
          {!isCourseComplete(course.id) && (
            <div className="text-center mt-8">
              <p className="text-sm text-slate-400 mb-4">Complete this course to earn your certificate.</p>
              <Link to={`/lesson/${course.id}/1`} className="btn btn-primary gap-2">
                Continue Course →
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
