using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GradeManagement.Data;

public static class SeedData
{
    public static async Task Initialize(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        // ─── Only seed if DB is empty ───
        if (await context.Users.AnyAsync()) return;

        Console.WriteLine("Seeding database...");

        // ─── 1. Classes ───
        var classes = new[]
        {
            new Class { Name = "21DTHA1", Department = "Khoa CNTT", AcademicYear = 2024 },
            new Class { Name = "21DTHA2", Department = "Khoa CNTT", AcademicYear = 2024 },
            new Class { Name = "21DTKD1", Department = "Khoa Kinh tế", AcademicYear = 2024 },
            new Class { Name = "21DTNN1", Department = "Khoa Ngoại ngữ", AcademicYear = 2024 },
        };
        context.Classes.AddRange(classes);
        await context.SaveChangesAsync();

        // ─── 2. Semesters ───
        var semesters = new[]
        {
            new Semester { Name = "HK1", AcademicYear = 2024, StartDate = new DateTime(2024, 9, 1), EndDate = new DateTime(2025, 1, 15) },
            new Semester { Name = "HK2", AcademicYear = 2024, StartDate = new DateTime(2025, 2, 1), EndDate = new DateTime(2025, 6, 15) },
            new Semester { Name = "HK3", AcademicYear = 2024, StartDate = new DateTime(2025, 6, 20), EndDate = new DateTime(2025, 8, 30) },
        };
        context.Semesters.AddRange(semesters);
        await context.SaveChangesAsync();

        // ─── 3. Subjects ───
        var subjects = new[]
        {
            new Subject { Code = "IT101", Name = "Lập trình C#", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "IT102", Name = "Cấu trúc dữ liệu", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "IT103", Name = "Cơ sở dữ liệu", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "IT104", Name = "Lập trình Web", Credits = 2, Department = "Khoa CNTT" },
            new Subject { Code = "IT105", Name = "ASP.NET Core MVC", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "IT106", Name = "Python cơ bản", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "MT101", Name = "Toán rời rạc", Credits = 3, Department = "Khoa CNTT" },
            new Subject { Code = "MT102", Name = "Xác suất thống kê", Credits = 2, Department = "Khoa CNTT" },
            new Subject { Code = "EN201", Name = "Tiếng Anh chuyên ngành", Credits = 2, Department = "Khoa Ngoại ngữ" },
            new Subject { Code = "PR101", Name = "Triết học Mác-Lênin", Credits = 3, Department = "Khoa Lý luận" },
        };
        context.Subjects.AddRange(subjects);
        await context.SaveChangesAsync();

        // ─── 4. Users (password: "demo123") ───
        var passwordHash = BCrypt.Net.BCrypt.HashPassword("demo123");

        // Admin
        var admin = new User
        {
            Email = "admin@school.edu.vn",
            PasswordHash = passwordHash,
            FullName = "Nguyễn Văn Hiệu",
            Role = "Admin",
            Phone = "0909123456",
            IsActive = true,
        };
        context.Users.Add(admin);

        // Students
        var students = new[]
        {
            new User { Email = "sv01@school.edu.vn", PasswordHash = passwordHash, FullName = "Lê Văn An", StudentCode = "21DTHA001", Role = "Student", ClassId = classes[0].Id, IsActive = true },
            new User { Email = "sv02@school.edu.vn", PasswordHash = passwordHash, FullName = "Trần Thị Bình", StudentCode = "21DTHA002", Role = "Student", ClassId = classes[0].Id, IsActive = true },
            new User { Email = "sv03@school.edu.vn", PasswordHash = passwordHash, FullName = "Phạm Văn Cường", StudentCode = "21DTHA003", Role = "Student", ClassId = classes[0].Id, IsActive = true },
            new User { Email = "sv04@school.edu.vn", PasswordHash = passwordHash, FullName = "Hoàng Thị Dung", StudentCode = "21DTHA004", Role = "Student", ClassId = classes[1].Id, IsActive = true },
            new User { Email = "sv05@school.edu.vn", PasswordHash = passwordHash, FullName = "Ngô Văn Em", StudentCode = "21DTKD001", Role = "Student", ClassId = classes[2].Id, IsActive = true },
            new User { Email = "sv06@school.edu.vn", PasswordHash = passwordHash, FullName = "Đỗ Thị Phương", StudentCode = "21DTKD002", Role = "Student", ClassId = classes[2].Id, IsActive = true },
            new User { Email = "sv07@school.edu.vn", PasswordHash = passwordHash, FullName = "Vũ Văn Giang", StudentCode = "21DTNN001", Role = "Student", ClassId = classes[3].Id, IsActive = true },
            new User { Email = "sv08@school.edu.vn", PasswordHash = passwordHash, FullName = "Mai Thị Hạnh", StudentCode = "21DTHA005", Role = "Student", ClassId = classes[0].Id, IsActive = true },
        };
        context.Users.AddRange(students);
        await context.SaveChangesAsync();

        // ─── 5. Grade Import Batches ───
        var batch = new GradeImportBatch
        {
            FileName = "bang-diem-HK1-2024.xlsx",
            UploadedById = admin.Id,
            TotalRecords = 16,
            SuccessCount = 16,
            ErrorCount = 0,
            Status = "Completed",
        };
        context.GradeImportBatches.Add(batch);
        await context.SaveChangesAsync();

        // ─── 6. Grade Sheets ───
        var allStudents = students.ToList();
        var scoresData = new[]
        {
            // Student 1 (An - 21DTHA001)
            new { StudentIdx = 0, SubjectIdx = 0, Score = 8.5, SemesterIdx = 0 },
            new { StudentIdx = 0, SubjectIdx = 1, Score = 7.0, SemesterIdx = 0 },
            new { StudentIdx = 0, SubjectIdx = 3, Score = 9.0, SemesterIdx = 0 },
            new { StudentIdx = 0, SubjectIdx = 6, Score = 6.5, SemesterIdx = 0 },
            // Student 2 (Bình - 21DTHA002)
            new { StudentIdx = 1, SubjectIdx = 0, Score = 9.0, SemesterIdx = 0 },
            new { StudentIdx = 1, SubjectIdx = 1, Score = 8.0, SemesterIdx = 0 },
            new { StudentIdx = 1, SubjectIdx = 2, Score = 7.5, SemesterIdx = 0 },
            new { StudentIdx = 1, SubjectIdx = 4, Score = 8.5, SemesterIdx = 0 },
            // Student 3 (Cường - 21DTHA003)
            new { StudentIdx = 2, SubjectIdx = 0, Score = 5.5, SemesterIdx = 0 },
            new { StudentIdx = 2, SubjectIdx = 1, Score = 4.0, SemesterIdx = 0 },
            new { StudentIdx = 2, SubjectIdx = 7, Score = 6.0, SemesterIdx = 0 },
            new { StudentIdx = 2, SubjectIdx = 2, Score = 5.0, SemesterIdx = 0 },
            // Student 4 (Dung - 21DTHA004)
            new { StudentIdx = 3, SubjectIdx = 4, Score = 9.5, SemesterIdx = 0 },
            new { StudentIdx = 3, SubjectIdx = 5, Score = 8.0, SemesterIdx = 0 },
            new { StudentIdx = 3, SubjectIdx = 0, Score = 7.5, SemesterIdx = 0 },
            new { StudentIdx = 3, SubjectIdx = 3, Score = 8.0, SemesterIdx = 0 },
        };

        foreach (var s in scoresData)
        {
            var score = s.Score;
            var grade = ConvertToGrade(score);
            var grade4 = ConvertToGrade4(score);

            var gs = new GradeSheet
            {
                StudentId = allStudents[s.StudentIdx].Id,
                SubjectId = subjects[s.SubjectIdx].Id,
                SemesterId = semesters[s.SemesterIdx].Id,
                Score = score,
                Grade = grade,
                Grade4 = grade4.ToString("F1"),
                Status = "Pending",  // chờ admin duyệt
                ImportBatchId = batch.Id,
            };
            context.GradeSheets.Add(gs);
        }
        await context.SaveChangesAsync();

        // ─── 7. Approvals (duyệt một số bảng điểm) ───
        var allGradeSheets = await context.GradeSheets.ToListAsync();
        var approvedSheets = allGradeSheets.Take(8).ToList();
        foreach (var gs in approvedSheets)
        {
            gs.Status = "Approved";
            gs.ApprovedById = admin.Id;
            gs.ApprovedAt = DateTime.UtcNow;

            context.Approvals.Add(new Approval
            {
                GradeSheetId = gs.Id,
                ApprovedById = admin.Id,
                Action = "Approved",
                Comment = "Dữ liệu hợp lệ. Đã phê duyệt.",
            });
        }

        // 1 bảng bị từ chối (Cường - 4.0 điểm)
        var rejectedGs = allGradeSheets.FirstOrDefault(gs =>
            gs.Score == 4.0);
        if (rejectedGs != null)
        {
            rejectedGs.Status = "Rejected";
            rejectedGs.ApprovedById = admin.Id;
            rejectedGs.ApprovedAt = DateTime.UtcNow;

            context.Approvals.Add(new Approval
            {
                GradeSheetId = rejectedGs.Id,
                ApprovedById = admin.Id,
                Action = "Rejected",
                Comment = "Điểm không hợp lệ. Vui lòng kiểm tra lại bảng điểm gốc.",
            });
        }

        await context.SaveChangesAsync();

        Console.WriteLine("Seed completed successfully!");
        Console.WriteLine("  Admin: admin@school.edu.vn / demo123");
        Console.WriteLine("  Students: sv01..sv08@school.edu.vn / demo123");
    }

    private static string ConvertToGrade(double score)
    {
        return score switch
        {
            >= 9.0 => "A+",
            >= 8.5 => "A",
            >= 8.0 => "B+",
            >= 7.0 => "B",
            >= 6.5 => "C+",
            >= 5.5 => "C",
            >= 5.0 => "D+",
            >= 4.0 => "D",
            _ => "F"
        };
    }

    private static double ConvertToGrade4(double score)
    {
        return score switch
        {
            >= 9.0 => 4.0,
            >= 8.5 => 3.7,
            >= 8.0 => 3.5,
            >= 7.0 => 3.0,
            >= 6.5 => 2.5,
            >= 5.5 => 2.0,
            >= 5.0 => 1.5,
            >= 4.0 => 1.0,
            _ => 0.0
        };
    }
}
