# Complaint email routing — December 2026
- All six letter templates now use a shared local recipient composer. The generated letter remains unchanged.
- Default To comes from the corroborated provider registry only, when sector and issue match. Other mailboxes can be added by the visitor.
- Cc is optional and initially empty. Internal escalation and issue-specific regulator contacts are offered only after the visitor supplies prior complaint details and confirms escalation is appropriate. Additional/manual addresses require acknowledgement before opening the email app.
- Electricity escalation is jurisdiction-dependent; no generic regulator email is guessed. Uncorroborated institution records are not suggested as email destinations. The user can independently confirm and manually add addresses.
- Email composition is local via mailto, with deduplication and encoded subject/body/Cc. The application does not send email. The email client may have its own limitations.
- Validation: regression tests added; full build/browser checks not executed in this connector environment. Existing registry corroboration is reused, not a new live verification of every mailbox.
