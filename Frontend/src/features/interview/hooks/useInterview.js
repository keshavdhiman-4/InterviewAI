import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect, useState, useCallback } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"


function formatApiErrorMessage(rawMessage, fallback) {
    if (!rawMessage) return fallback
    try {
        const parsed = JSON.parse(rawMessage)
        if (parsed?.error?.message) return parsed.error.message
        if (parsed?.message) return parsed.message
    } catch {
        // not JSON
    }
    return rawMessage
}

export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context
    const [error, setError] = useState(null)
    const [generating, setGenerating] = useState(false)
    const [reportsLoading, setReportsLoading] = useState(false)
    const [pdfLoading, setPdfLoading] = useState(false)
    const [pdfError, setPdfError] = useState(null)

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }) => {
        setGenerating(true)
        setError(null)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || "Failed to generate interview report.")
            return null
        } finally {
            setGenerating(false)
        }
    }, [setReport])

    const getReportById = useCallback(async (id) => {
        setLoading(true)
        setError(null)
        try {
            const response = await getInterviewReportById(id)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || "Failed to load interview report.")
            return null
        } finally {
            setLoading(false)
        }
    }, [setLoading, setReport])

    const getReports = useCallback(async () => {
        setReportsLoading(true)
        setError(null)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports || [])
            return response.interviewReports || []
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || "Failed to load interview reports.")
            return []
        } finally {
            setReportsLoading(false)
        }
    }, [setReports])

    const getResumePdf = useCallback(async (interviewReportId) => {
        setPdfLoading(true)
        setPdfError(null)
        try {
            const response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(url)
        } catch (err) {
            let message = err?.message || "Failed to generate resume PDF."
            if (err?.response?.data instanceof Blob) {
                try {
                    const text = await err.response.data.text()
                    const parsed = JSON.parse(text)
                    if (parsed?.message) message = parsed.message
                } catch {
                    // keep fallback message
                }
            } else if (err?.response?.data?.message) {
                message = err.response.data.message
            }
            setPdfError(formatApiErrorMessage(message, "Failed to generate resume PDF."))
        } finally {
            setPdfLoading(false)
        }
    }, [])

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId, getReportById, getReports ])

    return { loading, generating, reportsLoading, error, pdfLoading, pdfError, report, reports, generateReport, getReportById, getReports, getResumePdf }

}