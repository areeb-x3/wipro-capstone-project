package com.wipro.capstone.course;

import javax.persistence.*;
import javax.validation.constraints.*;

@Entity
@Table(name = "courses")
public class Course {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank @Column(nullable = false)
    private String title;
    private String category;
    @Column(length = 2000)
    private String description;
    private String duration;
    private String trainer;
    @PositiveOrZero
    private Double fee;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String v) { this.title = v; }
    public String getCategory() { return category; }
    public void setCategory(String v) { this.category = v; }
    public String getDescription() { return description; }
    public void setDescription(String v) { this.description = v; }
    public String getDuration() { return duration; }
    public void setDuration(String v) { this.duration = v; }
    public String getTrainer() { return trainer; }
    public void setTrainer(String v) { this.trainer = v; }
    public Double getFee() { return fee; }
    public void setFee(Double v) { this.fee = v; }
}
