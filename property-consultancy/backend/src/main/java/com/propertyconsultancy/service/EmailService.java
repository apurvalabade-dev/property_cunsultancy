package com.propertyconsultancy.service;

import com.propertyconsultancy.entity.Appointment;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.from}")
    private String fromEmail;

    @Async
    public void sendAppointmentConfirmationToCustomer(Appointment appointment) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(appointment.getCustomerEmail());
            message.setSubject("Appointment Confirmed — PropConsult");
            message.setText(
                "Dear " + appointment.getCustomerName() + ",\n\n" +
                "Your appointment has been booked successfully.\n\n" +
                "Property: " + appointment.getProperty().getTitle() + "\n" +
                "Location: " + appointment.getProperty().getCity() + ", " +
                              appointment.getProperty().getLocality() + "\n" +
                "Date: " + appointment.getAppointmentDate() + "\n" +
                "Time: " + appointment.getAppointmentTime() + "\n\n" +
                "Our agent will contact you shortly to confirm.\n\n" +
                "Thank you for choosing PropConsult.\n" +
                "Team PropConsult"
            );
            mailSender.send(message);
            log.info("Appointment confirmation sent to customer: {}", appointment.getCustomerEmail());
        } catch (Exception e) {
            log.error("Failed to send email to customer: {}", e.getMessage());
        }
    }

    @Async
    public void sendAppointmentNotificationToAgent(Appointment appointment, String agentEmail) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(agentEmail);
            message.setSubject("New Appointment Booked — PropConsult");
            message.setText(
                "Hello,\n\n" +
                "A new appointment has been booked for your property.\n\n" +
                "Property: " + appointment.getProperty().getTitle() + "\n" +
                "Customer: " + appointment.getCustomerName() + "\n" +
                "Customer Email: " + appointment.getCustomerEmail() + "\n" +
                "Customer Phone: " + appointment.getCustomerPhone() + "\n" +
                "Date: " + appointment.getAppointmentDate() + "\n" +
                "Time: " + appointment.getAppointmentTime() + "\n" +
                "Message: " + appointment.getMessage() + "\n\n" +
                "Please confirm the appointment with the customer.\n\n" +
                "Team PropConsult"
            );
            mailSender.send(message);
            log.info("Appointment notification sent to agent: {}", agentEmail);
        } catch (Exception e) {
            log.error("Failed to send email to agent: {}", e.getMessage());
        }
    }

    @Async
    public void sendEnquiryConfirmation(String customerEmail, String customerName,
                                         String propertyTitle) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(customerEmail);
            message.setSubject("Enquiry Received — PropConsult");
            message.setText(
                "Dear " + customerName + ",\n\n" +
                "Thank you for your enquiry about: " + propertyTitle + "\n\n" +
                "Our agent will get back to you within 24 hours.\n\n" +
                "Team PropConsult"
            );
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send enquiry confirmation: {}", e.getMessage());
        }
    }

    @Async
    public void sendPasswordResetEmail(String email, String firstName, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(email);
            message.setSubject("Reset Your Password — PropConsult");
            message.setText(
                "Dear " + firstName + ",\n\n" +
                "You requested a password reset.\n\n" +
                "Use this token to reset your password:\n" +
                token + "\n\n" +
                "This token expires in 1 hour.\n\n" +
                "If you did not request this, ignore this email.\n\n" +
                "Team PropConsult"
            );
            mailSender.send(message);
            log.info("Password reset email sent to: {}", email);
        } catch (Exception e) {
            log.error("Failed to send password reset email: {}", e.getMessage());
        }
    }
}
