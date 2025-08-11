import { getPersonBySlug, getAllPeople } from '@/lib/sanity.queries';
import { urlFor } from '@/lib/sanity.client';
import { Person } from '@/types/sanity';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PersonPage({ params }: PageProps) {
  const { slug } = await params;
  const person: Person | null = await getPersonBySlug(slug);

  if (!person) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back button */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Image */}
            <div className="md:w-1/2 lg:w-2/5">
              <div className="relative aspect-[4/5] md:aspect-square">
                {person.image ? (
                  <Image
                    src={urlFor(person.image).width(600).height(600).quality(95).url()}
                    alt={person.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                    <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-gray-400 text-4xl font-bold">
                        {person.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="md:w-1/2 lg:w-3/5 p-8 md:p-12">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {person.name}
                  </h1>
                  
                  {/* Group */}
                  {person.group && (
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-4">
                      {person.group.title}
                    </div>
                  )}
                </div>

                {/* Position & Company */}
                {(person.position || person.company) && (
                  <div className="space-y-2">
                    {person.position && (
                      <p className="text-lg font-medium text-gray-700">
                        {person.position}
                      </p>
                    )}
                    {person.company && (
                      <p className="text-lg text-gray-600">
                        at {person.company}
                      </p>
                    )}
                  </div>
                )}

                {/* Bio/Description */}
                {person.text && (
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed">
                      {person.text}
                    </p>
                  </div>
                )}

                {/* Contact/Links could be added here in the future */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate static params for all people (for static generation)
export async function generateStaticParams() {
  const people = await getAllPeople();
  
  return people.map((person) => ({
    slug: person.slug.current,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const person = await getPersonBySlug(slug);

  if (!person) {
    return {
      title: 'Person Not Found',
    };
  }

  return {
    title: `${person.name} | Studio Iida`,
    description: person.text || `Learn more about ${person.name} at Studio Iida`,
  };
}
