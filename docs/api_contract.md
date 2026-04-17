# API contract

## POST /api/leads

Request body:
- name: string
- company: string
- contact: string
- message: string
- type: "sample_report" | "discuss_task"

Success response:
- success: true
- message: string

Error response:
- success: false
- message: string
