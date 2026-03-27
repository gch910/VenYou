using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using VenYou.Api.Domain.Venues;

namespace VenYou.Api.Infrastructure.Persistence.Configurations;

public class VenueConfiguration : IEntityTypeConfiguration<Venue>
{
    public void Configure(EntityTypeBuilder<Venue> builder)
    {
        builder.ToTable("Venues");

        builder.HasKey(v => v.Id);

        builder.Property(v => v.Name)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(v => v.Location)
            .HasMaxLength(100)
            .IsRequired();

        builder.Property(v => v.Capacity);

        builder.Property(v => v.ImageUrl)
            .HasMaxLength(500);
    }
}